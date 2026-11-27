package cl.duoc.portafolio.dto;

import cl.duoc.portafolio.model.Rol;
import jakarta.validation.constraints.NotNull;

public record CambiarRolRequest(@NotNull(message = "el rol es obligatorio (ADMIN o USER)") Rol rol) {}
