package com.ecommerce.pedidos.naver.web;

import jakarta.persistence.*;
import static com.ecommerce.pedidos.naver.web.Contratos.*;

@Entity
@Table(name = "cliente")
class ClienteRegistro {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Long id;
    @Column(nullable = false, length = 120) String nome;
    @Column(nullable = false, length = 120) String email;
    @Column(nullable = false, unique = true, length = 11) String cpf;
    @Column(nullable = false, length = 20) String telefone;
    @Column(nullable = false, length = 8) String cep;
    @Column(nullable = false, length = 200) String endereco;

    protected ClienteRegistro() {}

    void atualizar(ClienteInput dados) {
        nome = dados.nome().strip();
        email = dados.email().strip();
        cpf = dados.cpf().replaceAll("[^0-9]", "");
        telefone = dados.telefone();
        cep = dados.cep().replace("-", "");
        endereco = dados.endereco().strip();
    }

    ClienteDto dto() {
        return new ClienteDto(id, nome, email, cpf, telefone, cep, endereco);
    }
}
