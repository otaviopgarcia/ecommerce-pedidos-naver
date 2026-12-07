package com.ecommerce.pedidos.naver.web;

import com.ecommerce.pedidos.naver.excecao.ECommerceException;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import static com.ecommerce.pedidos.naver.web.Contratos.*;

@RestController
@RequestMapping("/api")
class ApiPedidos {
    private final GestaoPedidos servico;

    ApiPedidos(GestaoPedidos servico) { this.servico = servico; }

    @GetMapping("/produtos")
    List<ProdutoDto> produtos() { return servico.produtos(); }

    @PostMapping("/produtos")
    ResponseEntity<ProdutoDto> criarProduto(@Valid @RequestBody ProdutoInput dados) {
        var produto = servico.salvarProduto(null, dados);
        return criado("produtos", produto.id(), produto);
    }

    @GetMapping("/produtos/{id}")
    ProdutoDto produto(@PathVariable long id) { return servico.produto(id); }

    @PutMapping("/produtos/{id}")
    ProdutoDto atualizarProduto(@PathVariable long id, @Valid @RequestBody ProdutoInput dados) {
        return servico.salvarProduto(id, dados);
    }

    @DeleteMapping("/produtos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void excluirProduto(@PathVariable long id) { servico.excluirProduto(id); }

    @GetMapping("/clientes")
    List<ClienteDto> clientes() { return servico.clientes(); }

    @PostMapping("/clientes")
    ResponseEntity<ClienteDto> criarCliente(@Valid @RequestBody ClienteInput dados) {
        var cliente = servico.salvarCliente(null, dados);
        return criado("clientes", cliente.id(), cliente);
    }

    @GetMapping("/clientes/{id}")
    ClienteDto cliente(@PathVariable long id) { return servico.cliente(id); }

    @PutMapping("/clientes/{id}")
    ClienteDto atualizarCliente(@PathVariable long id, @Valid @RequestBody ClienteInput dados) {
        return servico.salvarCliente(id, dados);
    }

    @DeleteMapping("/clientes/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void excluirCliente(@PathVariable long id) { servico.excluirCliente(id); }

    @GetMapping("/pedidos")
    List<PedidoDto> pedidos() { return servico.pedidos(); }

    @PostMapping("/pedidos")
    ResponseEntity<PedidoDto> criarPedido(@Valid @RequestBody PedidoInput dados) throws ECommerceException {
        var pedido = servico.salvarPedido(null, dados);
        return criado("pedidos", pedido.id(), pedido);
    }

    @GetMapping("/pedidos/{id}")
    PedidoDto pedido(@PathVariable long id) { return servico.pedido(id); }

    @PutMapping("/pedidos/{id}")
    PedidoDto atualizarPedido(@PathVariable long id, @Valid @RequestBody PedidoInput dados) throws ECommerceException {
        return servico.salvarPedido(id, dados);
    }

    @PatchMapping("/pedidos/{id}")
    PedidoDto alterarStatus(@PathVariable long id, @Valid @RequestBody StatusInput dados) {
        return servico.alterarStatus(id, dados.status());
    }

    @DeleteMapping("/pedidos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void excluirPedido(@PathVariable long id) { servico.excluirPedido(id); }

    @PostMapping("/pagamentos")
    PedidoDto pagar(@Valid @RequestBody PagamentoInput dados) throws ECommerceException { return servico.pagar(dados); }

    private static <T> ResponseEntity<T> criado(String recurso, Long id, T corpo) {
        return ResponseEntity.created(URI.create("/api/" + recurso + "/" + id)).body(corpo);
    }
}
