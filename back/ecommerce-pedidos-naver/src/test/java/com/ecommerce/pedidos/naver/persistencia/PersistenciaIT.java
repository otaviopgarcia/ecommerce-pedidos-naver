package com.ecommerce.pedidos.naver.persistencia;

import com.ecommerce.pedidos.naver.modelo.Cliente;
import com.ecommerce.pedidos.naver.modelo.Pedido;
import com.ecommerce.pedidos.naver.modelo.Produto;
import java.math.BigDecimal;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class PersistenciaIT {
    @Test
    void persisteItensEReverteBaixaQuandoUmProdutoFicaSemEstoque() throws Exception {
        try (var conn = ConexaoFactory.obterConexao()) {
            ConexaoFactory.inicializarSchema(conn);
            var dao = new ProdutoDao();
            var teclado = new Produto("JDBC-A", "Teclado", new BigDecimal("10.99"), 6);
            var mouse = new Produto("JDBC-B", "Mouse", new BigDecimal("2.00"), 4);
            dao.inserir(conn, teclado);
            dao.inserir(conn, mouse);
            var cliente = new Cliente("Teste JDBC", "11122233344", "jdbc@example.com");
            try (var sql = conn.createStatement()) {
                sql.executeUpdate("INSERT INTO cliente (id,nome,cpf,email) VALUES (700,'Teste JDBC','11122233344','jdbc@example.com')");
            }
            var pedido = new Pedido("JDBC-1", cliente);
            pedido.adicionarItem(teclado, 2);
            pedido.adicionarItem(mouse, 2);
            var transacao = new PedidoTransacaoDao();
            assertEquals(1, dao.atualizarEstoque(conn, "JDBC-B", 1));
            assertThrows(IllegalStateException.class, () -> transacao.registrarPedidoComBaixaEstoque(700L, pedido));
            assertEquals(6, dao.buscarPorCodigo(conn, "JDBC-A").orElseThrow().getQuantidadeEstoque());
            assertEquals(6, teclado.getQuantidadeEstoque());

            dao.atualizarEstoque(conn, "JDBC-B", 4);
            transacao.registrarPedidoComBaixaEstoque(700L, pedido);
            assertEquals(4, teclado.getQuantidadeEstoque());
            assertEquals(2, mouse.getQuantidadeEstoque());
            assertEquals(2, dao.listarTodos(conn).size());
            try (var sql = conn.createStatement(); var resultado = sql.executeQuery("SELECT COUNT(*) FROM item_pedido")) {
                assertTrue(resultado.next());
                assertEquals(2, resultado.getInt(1));
            }
            assertEquals(0, dao.excluirPorCodigo(conn, "AUSENTE"));
            assertTrue(dao.buscarPorCodigo(conn, "AUSENTE").isEmpty());
        }
    }
}
