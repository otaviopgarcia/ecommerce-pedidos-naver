package com.ecommerce.pedidos.naver.web;

import org.springframework.data.jpa.repository.JpaRepository;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

interface ProdutoRepository extends JpaRepository<ProdutoRegistro, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from ProdutoRegistro p where p.id = :id")
    Optional<ProdutoRegistro> bloquear(@Param("id") Long id);
}
