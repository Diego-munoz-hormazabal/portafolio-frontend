package cl.duoc.portafolio.service;

import cl.duoc.portafolio.dto.UsuarioDTO;
import cl.duoc.portafolio.model.Mensaje;
import cl.duoc.portafolio.model.Rol;
import cl.duoc.portafolio.model.Usuario;
import cl.duoc.portafolio.repository.MensajeRepository;
import cl.duoc.portafolio.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/** Administración de usuarios (solo ADMIN). */
@Service
public class UsuarioService {
    private final UsuarioRepository repo;
    private final MensajeRepository mensajes;

    public UsuarioService(UsuarioRepository repo, MensajeRepository mensajes) {
        this.repo = repo;
        this.mensajes = mensajes;
    }

    public List<UsuarioDTO> listar() {
        return repo.findAll().stream().map(UsuarioDTO::de).toList();
    }

    /**
     * Reglas de negocio:
     * - Un ADMIN no puede cambiarse el rol a sí mismo (evita quedarse sin acceso).
     * - Siempre debe quedar al menos un ADMIN en el sistema.
     */
    public UsuarioDTO cambiarRol(Long id, Rol nuevoRol, String solicitante) {
        Usuario u = obtener(id);
        if (u.getUsername().equals(solicitante)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No puedes cambiar tu propio rol");
        }
        if (u.getRol() == Rol.ADMIN && nuevoRol != Rol.ADMIN && repo.countByRol(Rol.ADMIN) <= 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Debe existir al menos un ADMIN");
        }
        u.setRol(nuevoRol);
        return UsuarioDTO.de(repo.save(u));
    }

    @Transactional
    public void eliminar(Long id, String solicitante) {
        Usuario u = obtener(id);
        if (u.getUsername().equals(solicitante)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No puedes eliminar tu propia cuenta");
        }
        if (u.getRol() == Rol.ADMIN && repo.countByRol(Rol.ADMIN) <= 1) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Debe existir al menos un ADMIN");
        }
        // Sus mensajes no se borran: quedan como anónimos
        List<Mensaje> suyos = mensajes.findByUsuarioUsernameOrderByIdDesc(u.getUsername());
        suyos.forEach(m -> m.setUsuario(null));
        mensajes.saveAll(suyos);
        repo.delete(u);
    }

    private Usuario obtener(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));
    }
}
