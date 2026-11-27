package cl.duoc.portafolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "el usuario es obligatorio")
        @Size(min = 3, max = 50, message = "debe tener entre 3 y 50 caracteres")
        String username,
        @NotBlank(message = "la contraseña es obligatoria")
        @Size(min = 4, message = "debe tener al menos 4 caracteres")
        String password) {}
