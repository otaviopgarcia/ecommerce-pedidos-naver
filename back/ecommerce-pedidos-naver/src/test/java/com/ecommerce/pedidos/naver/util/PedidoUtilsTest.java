package com.ecommerce.pedidos.naver.util;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class PedidoUtilsTest {
    @Test
    void calculaEFormataReciboComLimitesComerciais() {
        assertTrue(PedidoUtils.gerarNumeroDoPedido().matches("PED-[0-9]{6}"));
        assertEquals(0, PedidoUtils.calcularSubtotal(null, new int[0]));
        assertEquals(45, PedidoUtils.calcularSubtotal(new double[]{15, 5}, new int[]{2, 3}));
        assertEquals(0, PedidoUtils.calcularFrete(300));
        assertEquals(15, PedidoUtils.calcularFrete(299.99));
        assertEquals(50, PedidoUtils.calcularDesconto(2000));
        assertTrue(PedidoUtils.formatarLinhaDoRecibo(null, 1, 10).contains("Produto"));
        var recibo = PedidoUtils.montarReciboCompleto("PED-123456", new String[]{"Teclado"}, new double[]{50}, new int[]{2});
        assertTrue(recibo.contains("Teclado"));
        assertTrue(recibo.contains("TOTAL GERAL"));
        assertTrue(PedidoUtils.montarReciboCompleto(null, null, null, null).contains("Nenhum item"));
    }
}
