package cl.duoc.portafolio.repository;

import cl.duoc.portafolio.model.Noticia;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NoticiaRepository extends JpaRepository<Noticia, Long> {
    List<Noticia> findByCategoriaIgnoreCaseOrderByFechaDescIdDesc(String categoria);
    List<Noticia> findAllByOrderByFechaDescIdDesc();
}
