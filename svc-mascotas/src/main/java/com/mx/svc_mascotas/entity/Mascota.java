package com.mx.svc_mascotas.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Table(name = "MASCOTAS")
@Data
public class Mascota {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_MASCOTA")
    private Long id;

    @NotBlank
    @Size(max = 50)
    @Column(name = "NOMBRE", length = 50, nullable = false)
    private String nombre;

    @NotBlank
    @Size(max = 50)
    @Column(name = "RAZA", length = 50, nullable = false)
    private String raza;

    @NotNull
    @Min(0)
    @Column(name = "EDAD", nullable = false)
    private Integer edad;

    @NotBlank
    @Size(max = 100)
    @Column(name = "PROXIMA_CITA", length = 100, nullable = false)
    private String proximaCita;

    @NotNull
    @Column(name = "CLIENTE_ID", nullable = false)
    private Long clienteId;

    @NotNull
    @Column(name = "RESPONSABLE_ID", nullable = false)
    private Long responsableId;

    @NotNull
    @Column(name = "VETERINARIA_ID", nullable = false)
    private Long veterinariaId;
}
