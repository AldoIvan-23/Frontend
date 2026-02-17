package com.mx.svc_veterinaria.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;
import java.util.Map;

@FeignClient(name = "svc-clientes", path = "/clientes")
public interface ClientesClient {

    @GetMapping
    List<Map<String, Object>> obtenerTodos();
}
