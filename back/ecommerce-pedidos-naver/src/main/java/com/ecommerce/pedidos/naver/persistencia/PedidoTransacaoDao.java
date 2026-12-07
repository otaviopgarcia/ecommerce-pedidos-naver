package com.ecommerce.pedidos.naver.persistencia;

import com.ecommerce.pedidos.naver.modelo.Pedido;
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.LinkedHashMap;
import java.util.Map;
import com.ecommerce.pedidos.naver.modelo.Produto;

public class PedidoTransacaoDao {
    public void registrarPedidoComBaixaEstoque(Long clienteId, Pedido pedido) throws Exception {
        if (pedido.getItens().isEmpty()) throw new IllegalArgumentException("O pedido precisa de itens.");
        Map<Produto, Integer> saldos = new LinkedHashMap<>();
        try (Connection conn = ConexaoFactory.obterConexao()) {
            conn.setAutoCommit(false);
            try {
                long pedidoId = inserirPedido(conn, clienteId, pedido);
                try (var produto = conn.prepareStatement(
                        "SELECT id, quantidade_estoque FROM produto WHERE codigo = ? FOR UPDATE");
                     var baixar = conn.prepareStatement("UPDATE produto SET quantidade_estoque = ? WHERE id = ?");
                     var inserir = conn.prepareStatement(
                             "INSERT INTO item_pedido (pedido_id, produto_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)")) {
                    var itens = pedido.getItens().stream()
                            .sorted(java.util.Comparator.comparing(item -> item.getProduto().getCodigo())).toList();
                    for (var item : itens) {
                        produto.setString(1, item.getProduto().getCodigo());
                        try (var linha = produto.executeQuery()) {
                            if (!linha.next()) throw new IllegalStateException("Produto não encontrado no estoque.");
                            int saldo = linha.getInt("quantidade_estoque") - item.getQuantidade();
                            if (saldo < 0) throw new IllegalStateException("Estoque insuficiente para " + item.getProduto().getCodigo());
                            long produtoId = linha.getLong("id");
                            baixar.setInt(1, saldo);
                            baixar.setLong(2, produtoId);
                            baixar.executeUpdate();
                            inserir.setLong(1, pedidoId);
                            inserir.setLong(2, produtoId);
                            inserir.setInt(3, item.getQuantidade());
                            inserir.setBigDecimal(4, item.getPrecoPraticado());
                            inserir.executeUpdate();
                            saldos.put(item.getProduto(), saldo);
                        }
                    }
                }
                conn.commit();
            } catch (Exception erro) {
                try {
                    conn.rollback();
                } catch (SQLException falhaNoRollback) {
                    erro.addSuppressed(falhaNoRollback);
                }
                throw erro;
            }
        }
        saldos.forEach(Produto::setQuantidadeEstoque);
    }

    private long inserirPedido(Connection conn, long clienteId, Pedido pedido) throws SQLException {
        try (var ps = conn.prepareStatement(
                "INSERT INTO pedido (numero, cliente_id, situacao, valor_total) VALUES (?, ?, ?, ?)",
                Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, pedido.getNumero());
            ps.setLong(2, clienteId);
            ps.setString(3, pedido.getSituacao().name());
            ps.setBigDecimal(4, pedido.calcularValorTotal());
            ps.executeUpdate();
            try (var id = ps.getGeneratedKeys()) {
                if (!id.next()) throw new SQLException("Identificador do pedido não gerado.");
                return id.getLong(1);
            }
        }
    }
}
