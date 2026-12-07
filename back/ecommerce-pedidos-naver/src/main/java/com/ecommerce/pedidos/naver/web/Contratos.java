package com.ecommerce.pedidos.naver.web;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

final class Contratos {
    record ProdutoInput(@NotBlank @Size(max = 120) String nome,
                        @Size(max = 1000) String descricao,
                        @NotNull @DecimalMin("0.01") @Digits(integer = 10, fraction = 2) BigDecimal preco,
                        @NotBlank @Size(max = 80) String categoria,
                        @NotNull @Min(0) Integer estoque,
                        @Size(max = 500) String imagemUrl) {}

    record ProdutoDto(Long id, String nome, String descricao, BigDecimal preco,
                      String categoria, int estoque, String imagemUrl) {}

    record ClienteInput(@NotBlank @Size(max = 120) String nome,
                        @NotBlank @Email @Size(max = 120) String email,
                        @NotBlank @Pattern(regexp = "(?:[0-9]{11}|[0-9]{3}\\.[0-9]{3}\\.[0-9]{3}-[0-9]{2})") String cpf,
                        @NotBlank @Pattern(regexp = "[0-9()+ .-]{10,20}") String telefone,
                        @NotBlank @Pattern(regexp = "[0-9]{5}-?[0-9]{3}") String cep,
                        @NotBlank @Size(max = 200) String endereco) {}

    record ClienteDto(Long id, String nome, String email, String cpf, String telefone, String cep,
                      String endereco) {}

    record ItemInput(@NotNull @Positive Long produtoId, @NotNull @Min(1) @Max(9999) Integer quantidade) {}
    record PedidoInput(@NotNull @Positive Long clienteId, @NotBlank @Size(max = 200) String endereco,
                       @NotEmpty @Size(max = 100) List<@NotNull @Valid ItemInput> itens) {}
    record ItemDto(Long id, String nome, int quantidade, BigDecimal preco) {}
    record PedidoDto(Long id, Instant data, String cliente, String endereco, BigDecimal total,
                     Metodo formaPagamento, Status status, List<ItemDto> itens, List<EventoDto> historico) {}
    record EventoDto(Status status, Instant data) {}
    record StatusInput(@NotNull Status status) {}
    record PagamentoInput(@NotNull @Positive Long pedidoId, @NotNull Metodo metodo,
                          @NotNull Resultado resultado) {}

    enum Status { PENDENTE, PAGO, ENVIADO, ENTREGUE, CANCELADO }
    enum Metodo { PIX, CARTAO, BOLETO }
    enum Resultado { APROVADO, RECUSADO, PENDENTE }
}
