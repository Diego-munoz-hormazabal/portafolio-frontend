package cl.duoc.portafolio.dto;

import cl.duoc.portafolio.model.Usuario;

import java.time.LocalDateTime;

/** Vista pública de un usuario (sin contraseña). */
public record UsuarioDTO(Long id, String username, String rol, LocalDateTime fechaRegistro) {
    public static UsuarioDTO de(Usuario u) {
        return new UsuarioDTO(u.getId(), u.getUsername(), u.getRol().name(), u.getFechaRegistro());
    }
}
