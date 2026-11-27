package cl.duoc.portafolio.repository;

import cl.duoc.portafolio.model.Rol;
import cl.duoc.portafolio.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByUsername(String username);
    boolean existsByUsername(String username);
    long countByRol(Rol rol);
}
