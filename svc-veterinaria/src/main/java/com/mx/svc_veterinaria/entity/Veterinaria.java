package com.mx.svc_veterinaria.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Table(name = "VETERINARIAS")
@Data
public class Veterinaria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_VETERINARIA")
    private Long id;

    @NotBlank
    @Size(max = 50)
    @Column(name = "NOMBRE", length = 50, nullable = false)
    private String nombre;

    @NotBlank
    @Size(max = 100)
    @Column(name = "DIRECCION", length = 100, nullable = false)
    private String direccion;

    @NotBlank
    @Size(min = 7, max = 15)
    @Pattern(regexp = "^[0-9]+$", message = "El telefono debe contener solo numeros.")
    @Column(name = "TELEFONO", length = 15, nullable = false)
    private String telefono;
}
