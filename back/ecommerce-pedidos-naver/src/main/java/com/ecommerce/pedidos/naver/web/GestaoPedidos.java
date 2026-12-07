package com.ecommerce.pedidos.naver.web;

import com.ecommerce.pedidos.naver.excecao.*;
import com.ecommerce.pedidos.naver.modelo.Cliente;
import com.ecommerce.pedidos.naver.modelo.Pedido;
import com.ecommerce.pedidos.naver.modelo.Produto;
import com.ecommerce.pedidos.naver.modelo.pagamento.ProcessadorPagamento;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import static com.ecommerce.pedidos.naver.web.Contratos.*;

@Service
@Transactional(rollbackFor = ECommerceException.class)
class GestaoPedidos {
    private final ProdutoRepository produtos;
    private final ClienteRepository clientes;
    private final PedidoRepository pedidos;

    GestaoPedidos(ProdutoRepository produtos, ClienteRepository clientes, PedidoRepository pedidos) {
        this.produtos = produtos;
        this.clientes = clientes;
        this.pedidos = pedidos;
    }

    @Transactional(readOnly = true)
    public List<ProdutoDto> produtos() {
        return produtos.findAll(Sort.by("nome")).stream().map(ProdutoRegistro::dto).toList();
    }

    @Transactional(readOnly = true)
    public ProdutoDto produto(long id) {
        return produtos.findById(id).orElseThrow(() -> ausente("Produto", id)).dto();
    }

    public ProdutoDto salvarProduto(Long id, ProdutoInput dados) {
        ProdutoRegistro produto = id == null ? new ProdutoRegistro()
                : produtos.bloquear(id).orElseThrow(() -> ausente("Produto", id));
        produto.atualizar(dados);
        return produtos.saveAndFlush(produto).dto();
    }

    public void excluirProduto(long id) {
        produtos.delete(produtos.bloquear(id).orElseThrow(() -> ausente("Produto", id)));
    }

    @Transactional(readOnly = true)
    public List<ClienteDto> clientes() {
        return clientes.findAll(Sort.by("nome")).stream().map(ClienteRegistro::dto).toList();
    }

    @Transactional(readOnly = true)
    public ClienteDto cliente(long id) {
        return buscarCliente(id).dto();
    }

    public ClienteDto salvarCliente(Long id, ClienteInput dados) {
        ClienteRegistro cliente = id == null ? new ClienteRegistro() : buscarCliente(id);
        cliente.atualizar(dados);
        return clientes.saveAndFlush(cliente).dto();
    }

    public void excluirCliente(long id) {
        clientes.delete(buscarCliente(id));
        clientes.flush();
    }

    @Transactional(readOnly = true)
    public List<PedidoDto> pedidos() {
        return pedidos.findAll(Sort.by(Sort.Direction.DESC, "id")).stream().map(PedidoRegistro::dto).toList();
    }

    @Transactional(readOnly = true)
    public PedidoDto pedido(long id) {
        return pedidos.findById(id).orElseThrow(() -> ausente("Pedido", id)).dto();
    }

    public PedidoDto salvarPedido(Long id, PedidoInput dados) throws ECommerceException {
        PedidoRegistro registro = id == null ? new PedidoRegistro() : bloquearPedido(id);
        if (registro.status != Status.PENDENTE) throw conflito("Somente um pedido pendente pode ser editado.");

        registro.cliente = buscarCliente(dados.clienteId());
        registro.endereco = dados.endereco().strip();
        Pedido dominio = pedidoDeDominio(registro);
        Map<Long, Integer> quantidades = new TreeMap<>();
        dados.itens().forEach(i -> quantidades.merge(i.produtoId(), i.quantidade(), Integer::sum));

        registro.itens.clear();
        for (var item : quantidades.entrySet()) {
            ProdutoRegistro produto = produtos.findById(item.getKey())
                    .orElseThrow(() -> ausente("Produto", item.getKey()));
            dominio.adicionarItem(produtoDeDominio(produto, produto.preco), item.getValue());
            registro.itens.add(new PedidoRegistro.Item(produto, item.getValue()));
        }
        registro.total = dominio.calcularValorTotal();
        if (id == null) registro.registrar(Status.PENDENTE);
        return pedidos.saveAndFlush(registro).dto();
    }

    public PedidoDto pagar(PagamentoInput dados) throws ECommerceException {
        PedidoRegistro registro = bloquearPedido(dados.pedidoId());
        if (registro.status != Status.PENDENTE) throw conflito("O pedido não está pendente.");
        if (dados.resultado() == Resultado.RECUSADO) {
            throw new PagamentoRecusadoException(dados.metodo().name(), "Pagamento simulado recusado.");
        }
        registro.metodo = dados.metodo();
        if (dados.resultado() == Resultado.PENDENTE) return registro.dto();

        Pedido dominio = pedidoDeDominio(registro);
        Map<Long, ProdutoRegistro> estoque = new TreeMap<>();
        for (Long id : registro.itens.stream().map(i -> i.produtoId).distinct().sorted().toList()) {
            estoque.put(id, produtos.bloquear(id).orElseThrow(() -> conflito("Um produto do pedido foi removido.")));
        }
        for (var item : registro.itens) {
            dominio.adicionarItem(produtoDeDominio(estoque.get(item.produtoId), item.preco), item.quantidade);
        }
        dominio.pagar(new PagamentoSimulado(dados.metodo(), registro.id));
        dominio.getItens().forEach(item -> estoque.get(Long.valueOf(item.getProduto().getCodigo())).estoque =
                item.getProduto().getQuantidadeEstoque());
        registro.registrar(Status.PAGO);
        return registro.dto();
    }

    public PedidoDto alterarStatus(long id, Status destino) {
        PedidoRegistro registro = bloquearPedido(id);
        boolean permitido = switch (registro.status) {
            case PENDENTE -> destino == Status.CANCELADO;
            case PAGO -> destino == Status.ENVIADO;
            case ENVIADO -> destino == Status.ENTREGUE;
            case ENTREGUE, CANCELADO -> false;
        };
        if (!permitido) throw conflito("Transição de status não permitida.");
        registro.registrar(destino);
        return registro.dto();
    }

    public void excluirPedido(long id) {
        PedidoRegistro registro = bloquearPedido(id);
        if (registro.status != Status.PENDENTE && registro.status != Status.CANCELADO) {
            throw conflito("Somente pedidos pendentes ou cancelados podem ser excluídos.");
        }
        pedidos.delete(registro);
    }

    private PedidoRegistro bloquearPedido(long id) {
        return pedidos.bloquear(id).orElseThrow(() -> ausente("Pedido", id));
    }

    private ClienteRegistro buscarCliente(long id) {
        return clientes.findById(id).orElseThrow(() -> ausente("Cliente", id));
    }

    private Pedido pedidoDeDominio(PedidoRegistro registro) {
        var cliente = registro.cliente;
        return new Pedido("PED-" + (registro.id == null ? "NOVO" : registro.id),
                new Cliente(cliente.nome, cliente.cpf, cliente.email));
    }

    private Produto produtoDeDominio(ProdutoRegistro produto, BigDecimal preco) {
        return new Produto(produto.id.toString(), produto.nome, preco, produto.estoque);
    }

    private static ResponseStatusException ausente(String tipo, long id) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, tipo + " " + id + " não encontrado.");
    }

    private static ResponseStatusException conflito(String mensagem) {
        return new ResponseStatusException(HttpStatus.CONFLICT, mensagem);
    }

    private record PagamentoSimulado(Metodo metodo, Long pedidoId) implements ProcessadorPagamento {
        public boolean processar(BigDecimal valor) { return valor.signum() > 0; }
        public String getComprovante() { return "SIM-" + pedidoId; }
        public String getDescricao() { return "Simulação via " + metodo; }
    }
}
