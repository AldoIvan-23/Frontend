package com.mx.svc_veterinaria.repository;

import com.mx.svc_veterinaria.entity.Veterinaria;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VeterinariaRepository extends JpaRepository<Veterinaria, Long> {
}
