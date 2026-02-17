package com.mx.svc_responsables.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Table(name = "RESPONSABLES")
@Data
public class Responsable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_RESPONSABLE")
    private Long id;

    @NotBlank
    @Size(max = 50)
    @Column(name = "NOMBRE", length = 50, nullable = false)
    private String nombre;

    @NotBlank
    @Size(min = 7, max = 15)
    @Pattern(regexp = "^[0-9]+$", message = "El contacto debe contener solo numeros.")
    @Column(name = "CONTACTO", length = 15, nullable = false)
    private String contacto;

    @NotNull
    @Column(name = "VETERINARIA_ID", nullable = false)
    private Long veterinariaId;
}
