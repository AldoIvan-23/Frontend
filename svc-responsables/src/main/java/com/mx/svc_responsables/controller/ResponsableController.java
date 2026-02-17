package com.mx.svc_responsables.controller;

import com.mx.svc_responsables.entity.Responsable;
import com.mx.svc_responsables.repository.ResponsableRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/responsables")
public class ResponsableController {

    private final ResponsableRepository repo;

    public ResponsableController(ResponsableRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Responsable> listar() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Responsable> crear(@Valid @RequestBody Responsable responsable) {
        Responsable nuevo = repo.save(responsable);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @Valid @RequestBody Responsable datos) {
        return repo.findById(id)
                .map(r -> {
                    r.setNombre(datos.getNombre());
                    r.setContacto(datos.getContacto());
                    r.setVeterinariaId(datos.getVeterinariaId());
                    repo.save(r);
                    return ResponseEntity.ok(r);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        if (!repo.existsById(id))
            return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

