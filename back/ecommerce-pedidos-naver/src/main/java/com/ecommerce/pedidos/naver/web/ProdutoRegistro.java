package com.ecommerce.pedidos.naver.web;

import jakarta.persistence.*;
import java.math.BigDecimal;
import static com.ecommerce.pedidos.naver.web.Contratos.*;

@Entity
@Table(name = "produto")
class ProdutoRegistro {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    @Column(nullable = false, unique = true, length = 120) String nome;
    @Column(length = 1000) String descricao;
    @Column(nullable = false, precision = 15, scale = 2) BigDecimal preco;
    @Column(nullable = false, length = 80) String categoria;
    @Column(nullable = false) int estoque;
    @Column(length = 500) String imagemUrl;

    protected ProdutoRegistro() {}

    void atualizar(ProdutoInput dados) {
        nome = dados.nome().strip();
        descricao = dados.descricao();
        preco = dados.preco();
        categoria = dados.categoria().strip();
        estoque = dados.estoque();
        imagemUrl = dados.imagemUrl();
    }

    ProdutoDto dto() {
        return new ProdutoDto(id, nome, descricao, preco, categoria, estoque, imagemUrl);
    }
}
