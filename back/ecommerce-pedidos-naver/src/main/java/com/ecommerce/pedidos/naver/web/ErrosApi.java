package com.ecommerce.pedidos.naver.web;

import com.ecommerce.pedidos.naver.excecao.*;
import java.util.List;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.*;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.server.ResponseStatusException;

@RestControllerAdvice
class ErrosApi {
    record Campo(String campo, String mensagem) {}
    record Erro(int status, String mensagem, List<Campo> campos) {}

    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity<Erro> validacao(MethodArgumentNotValidException erro) {
        var campos = erro.getBindingResult().getFieldErrors().stream()
                .map(e -> new Campo(e.getField(), e.getDefaultMessage())).toList();
        return ResponseEntity.badRequest().body(new Erro(400, "Verifique os campos informados.", campos));
    }

    @ExceptionHandler({HttpMessageNotReadableException.class, MethodArgumentTypeMismatchException.class})
    ResponseEntity<Erro> formatoInvalido() { return erro(HttpStatus.BAD_REQUEST, "Formato de requisição inválido."); }

    @ExceptionHandler(IllegalArgumentException.class)
    ResponseEntity<Erro> argumentoInvalido(IllegalArgumentException e) { return erro(HttpStatus.BAD_REQUEST, e.getMessage()); }

    @ExceptionHandler(ResponseStatusException.class)
    ResponseEntity<Erro> status(ResponseStatusException e) { return erro(e.getStatusCode(), e.getReason()); }

    @ExceptionHandler(ClienteNaoEncontradoException.class)
    ResponseEntity<Erro> clienteAusente(ClienteNaoEncontradoException e) { return erro(HttpStatus.NOT_FOUND, e.getMessage()); }

    @ExceptionHandler(ECommerceException.class)
    ResponseEntity<Erro> conflito(ECommerceException e) { return erro(HttpStatus.CONFLICT, e.getMessage()); }

    @ExceptionHandler(DataIntegrityViolationException.class)
    ResponseEntity<Erro> integridade() { return erro(HttpStatus.CONFLICT, "Já existe um registro com esses dados ou vinculado a ele."); }

    @ExceptionHandler(DataAccessException.class)
    ResponseEntity<Erro> banco() {
        return erro(HttpStatus.INTERNAL_SERVER_ERROR, "Não foi possível concluir a operação no banco de dados.");
    }

    private ResponseEntity<Erro> erro(HttpStatusCode status, String mensagem) {
        return ResponseEntity.status(status).body(new Erro(status.value(), mensagem, List.of()));
    }
}
