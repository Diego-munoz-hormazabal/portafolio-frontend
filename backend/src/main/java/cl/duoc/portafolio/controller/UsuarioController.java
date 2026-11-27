package cl.duoc.portafolio.controller;

import cl.duoc.portafolio.dto.CambiarRolRequest;
import cl.duoc.portafolio.dto.UsuarioDTO;
import cl.duoc.portafolio.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@Tag(name = "5. Usuarios", description = "Administración de usuarios y roles (solo ADMIN)")
public class UsuarioController {
    private final UsuarioService service;

    public UsuarioController(UsuarioService service) { this.service = service; }

    @GetMapping
    @Operation(summary = "Listar usuarios (sin contraseñas)")
    public List<UsuarioDTO> listar() { return service.listar(); }

    @PutMapping("/{id}/rol")
    @Operation(summary = "Cambiar el rol de un usuario (ADMIN / USER)")
    public UsuarioDTO cambiarRol(@PathVariable Long id, @Valid @RequestBody CambiarRolRequest req, Principal principal) {
        return service.cambiarRol(id, req.rol(), principal.getName());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Eliminar usuario")
    public void eliminar(@PathVariable Long id, Principal principal) {
        service.eliminar(id, principal.getName());
    }
}
