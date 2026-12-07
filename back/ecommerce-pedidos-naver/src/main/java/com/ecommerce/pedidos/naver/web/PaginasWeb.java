package com.ecommerce.pedidos.naver.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
class PaginasWeb {
    @GetMapping({"/admin/produtos", "/admin/clientes", "/carrinho", "/checkout",
            "/pedidos", "/pedidos/{id}", "/produtos/{id}"})
    String paginaDoReact() {
        return "forward:/index.html";
    }
}
