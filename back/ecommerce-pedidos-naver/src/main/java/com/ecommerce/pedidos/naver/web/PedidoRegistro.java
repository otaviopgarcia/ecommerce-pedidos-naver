package com.ecommerce.pedidos.naver.web;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import static com.ecommerce.pedidos.naver.web.Contratos.*;

@Entity
@Table(name = "pedido")
class PedidoRegistro {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    @ManyToOne(optional = false) ClienteRegistro cliente;
    @Column(nullable = false, length = 200) String endereco;
    @Column(nullable = false) Instant data = Instant.now();
    @Column(nullable = false, precision = 18, scale = 2) BigDecimal total = BigDecimal.ZERO;
    @Enumerated(EnumType.STRING) Metodo metodo;
    @Enumerated(EnumType.STRING) @Column(nullable = false) Status status = Status.PENDENTE;
    @ElementCollection @CollectionTable(name = "item_pedido", joinColumns = @JoinColumn(name = "pedido_id"))
    @OrderColumn(name = "posicao") List<Item> itens = new ArrayList<>();
    @ElementCollection @CollectionTable(name = "evento_pedido", joinColumns = @JoinColumn(name = "pedido_id"))
    @OrderColumn(name = "posicao") List<Evento> historico = new ArrayList<>();

    protected PedidoRegistro() {}

    void registrar(Status novoStatus) {
        status = novoStatus;
        historico.add(new Evento(novoStatus, Instant.now()));
    }

    PedidoDto dto() {
        return new PedidoDto(id, data, cliente.nome, endereco, total, metodo, status,
                itens.stream().map(i -> new ItemDto(i.produtoId, i.nome, i.quantidade, i.preco)).toList(),
                historico.stream().map(e -> new EventoDto(e.status, e.data)).toList());
    }

    @Embeddable
    static class Item {
        @Column(nullable = false) Long produtoId;
        @Column(nullable = false, length = 120) String nome;
        @Column(nullable = false) int quantidade;
        @Column(nullable = false, precision = 15, scale = 2) BigDecimal preco;

        protected Item() {}

        Item(ProdutoRegistro produto, int quantidade) {
            produtoId = produto.id;
            nome = produto.nome;
            preco = produto.preco;
            this.quantidade = quantidade;
        }
    }

    @Embeddable
    static class Evento {
        @Enumerated(EnumType.STRING) @Column(nullable = false) Status status;
        @Column(nullable = false) Instant data;

        protected Evento() {}

        Evento(Status status, Instant data) {
            this.status = status;
            this.data = data;
        }
    }
}
