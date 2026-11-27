package cl.duoc.portafolio.repository;

import cl.duoc.portafolio.model.Mensaje;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MensajeRepository extends JpaRepository<Mensaje, Long> {
    List<Mensaje> findAllByOrderByIdDesc();
    List<Mensaje> findByUsuarioUsernameOrderByIdDesc(String username);
}
