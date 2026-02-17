package com.mx.svc_clientes.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Table(name = "CLIENTES")
@Data
public class Cliente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_CLIENTE")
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
    @Pattern(regexp = "^[0-9]+$", message = "El contacto debe contener solo numeros.")
    @Column(name = "CONTACTO", length = 15, nullable = false)
    private String contacto;
}
