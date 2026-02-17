package com.mx.svc_veterinaria.controller;

import com.mx.svc_veterinaria.client.ClientesClient;
import com.mx.svc_veterinaria.entity.Veterinaria;
import com.mx.svc_veterinaria.repository.VeterinariaRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@RestController
@RequestMapping("/veterinaria")
public class VeterinariaController {

    private final VeterinariaRepository repo;
    private final ClientesClient clientesClient;
    private final RestTemplate restTemplate;

    public VeterinariaController(VeterinariaRepository repo, ClientesClient clientesClient, RestTemplate restTemplate) {
        this.repo = repo;
        this.clientesClient = clientesClient;
        this.restTemplate = restTemplate;
    }

    @GetMapping
    public List<Veterinaria> listar() {
        return repo.findAll();
    }

    @PostMapping
    public ResponseEntity<Veterinaria> crear(@Valid @RequestBody Veterinaria v) {
        Veterinaria nueva = repo.save(v);
        return ResponseEntity.status(HttpStatus.CREATED).body(nueva);
    }

    @GetMapping("/clientes")
    public ResponseEntity<?> obtenerClientes() {
        try {
            return ResponseEntity.ok(clientesClient.obtenerTodos());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body("El servicio de clientes no esta disponible.");
        }
    }

    @GetMapping("/responsables")
    public ResponseEntity<?> obtenerResponsables() {
        try {
            List<?> responsables = restTemplate.getForObject(
                    "http://svc-responsables/responsables",
                    List.class
            );
            return ResponseEntity.ok(responsables);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                    .body("El servicio de responsables no esta disponible.");
        }
    }
}
