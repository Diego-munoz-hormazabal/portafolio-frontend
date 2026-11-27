package cl.duoc.portafolio.dto;

/** Respuesta de login/registro: el token JWT y los datos mínimos para la sesión del frontend. */
public record AuthResponse(String token, String username, String rol, long expiraEnMs) {}
