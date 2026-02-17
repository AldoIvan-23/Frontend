package com.mx.svc_mascotas.controller;

import com.mx.svc_mascotas.entity.Mascota;
import com.mx.svc_mascotas.repository.MascotaRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/mascotas")
public class MascotaController {

    private final MascotaRepository repo;

    public MascotaController(MascotaRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Mascota> listar() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Mascota> crear(@Valid @RequestBody Mascota mascota) {
        Mascota nueva = repo.save(mascota);
        return ResponseEntity.status(HttpStatus.CREATED).body(nueva);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(@PathVariable Long id, @Valid @RequestBody Mascota datos) {
        return repo.findById(id)
                .map(m -> {
                    m.setNombre(datos.getNombre());
                    m.setRaza(datos.getRaza());
                    m.setEdad(datos.getEdad());
                    m.setProximaCita(datos.getProximaCita());
                    m.setClienteId(datos.getClienteId());
                    m.setResponsableId(datos.getResponsableId());
                    m.setVeterinariaId(datos.getVeterinariaId());
                    repo.save(m);
                    return ResponseEntity.ok(m);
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
