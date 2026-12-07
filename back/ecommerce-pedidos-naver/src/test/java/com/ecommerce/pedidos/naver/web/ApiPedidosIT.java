package com.ecommerce.pedidos.naver.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:naver_integracao")
@AutoConfigureMockMvc
class ApiPedidosIT {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;

    @Test
    void criaPagaEConsultaPedidoSemCobrarDuasVezes() throws Exception {
        long cliente = criar("/api/clientes", """
                {"nome":"Cliente Demo","cpf":"52998224725","email":"demo@example.com",
                 "telefone":"11912345678","cep":"13560001","endereco":"Rua Demo, 10"}
                """);
        long teclado = criar("/api/produtos", """
                {"nome":"Teclado","preco":150.10,"categoria":"Periféricos","estoque":4}
                """);
        long mouse = criar("/api/produtos", """
                {"nome":"Mouse","preco":79.90,"categoria":"Periféricos","estoque":2}
                """);
        long pedido = criar("/api/pedidos", """
                {"clienteId":%d,"endereco":"Rua Demo, 10","itens":[
                 {"produtoId":%d,"quantidade":2},{"produtoId":%d,"quantidade":1}]}
                """.formatted(cliente, teclado, mouse));

        mvc.perform(post("/api/pagamentos").contentType("application/json").content("""
                {"pedidoId":%d,"metodo":"PIX","resultado":"RECUSADO"}
                """.formatted(pedido))).andExpect(status().isConflict()).andExpect(jsonPath("$.status").value(409));
        mvc.perform(get("/api/produtos/{id}", teclado)).andExpect(jsonPath("$.estoque").value(4));

        var aprovado = """
                {"pedidoId":%d,"metodo":"PIX","resultado":"APROVADO"}
                """.formatted(pedido);
        mvc.perform(post("/api/pagamentos").contentType("application/json").content(aprovado))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("PAGO"))
                .andExpect(jsonPath("$.total").value(380.10));
        mvc.perform(post("/api/pagamentos").contentType("application/json").content(aprovado))
                .andExpect(status().isConflict());
        mvc.perform(get("/api/produtos/{id}", teclado)).andExpect(jsonPath("$.estoque").value(2));
        mvc.perform(get("/api/produtos/{id}", mouse)).andExpect(jsonPath("$.estoque").value(1));
        mvc.perform(patch("/api/pedidos/{id}", pedido).contentType("application/json")
                        .content("{\"status\":\"ENVIADO\"}"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.historico[2].status").value("ENVIADO"));
        mvc.perform(get("/api/pedidos/{id}", pedido)).andExpect(status().isOk())
                .andExpect(jsonPath("$.cliente").value("Cliente Demo"))
                .andExpect(jsonPath("$.itens.length()").value(2));
    }

    @Test
    void validaDtoETrataRecursoAusente() throws Exception {
        mvc.perform(post("/api/produtos").contentType("application/json")
                        .content("{\"nome\":\"Inválido\",\"preco\":-10,\"categoria\":\"Teste\",\"estoque\":0}"))
                .andExpect(status().isBadRequest()).andExpect(jsonPath("$.campos[0].campo").value("preco"));
        mvc.perform(get("/api/produtos/999999")).andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    private long criar(String rota, String corpo) throws Exception {
        var resposta = mvc.perform(post(rota).contentType("application/json").content(corpo))
                .andExpect(status().isCreated()).andExpect(header().exists("Location"))
                .andReturn().getResponse();
        return json.readTree(resposta.getContentAsString()).get("id").asLong();
    }
}
