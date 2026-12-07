package com.ecommerce.pedidos.naver.web;

import org.springframework.data.jpa.repository.JpaRepository;

interface ClienteRepository extends JpaRepository<ClienteRegistro, Long> {
}
