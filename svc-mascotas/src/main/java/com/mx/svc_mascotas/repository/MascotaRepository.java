package com.mx.svc_mascotas.repository;

import com.mx.svc_mascotas.entity.Mascota;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MascotaRepository extends JpaRepository<Mascota, Long> {
}
