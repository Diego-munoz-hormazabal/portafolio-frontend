package cl.duoc.portafolio.service;

import cl.duoc.portafolio.model.Proyecto;
import cl.duoc.portafolio.repository.ProyectoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ProyectoService {
    private final ProyectoRepository repo;

    public ProyectoService(ProyectoRepository repo) { this.repo = repo; }

    public List<Proyecto> listar() { return repo.findAll(); }

    public Proyecto obtener(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Proyecto no encontrado"));
    }

    public Proyecto crear(Proyecto p) {
        p.setId(null);
        p.setTecnologias(limpiar(p.getTecnologias()));
        return repo.save(p);
    }

    public Proyecto actualizar(Long id, Proyecto datos) {
        Proyecto p = obtener(id);
        p.setTitulo(datos.getTitulo());
        p.setDescripcion(datos.getDescripcion());
        p.setTecnologias(limpiar(datos.getTecnologias()));
        p.setImagen(datos.getImagen());
        p.setLink(datos.getLink());
        return repo.save(p);
    }

    public void eliminar(Long id) { repo.delete(obtener(id)); }

    /** Quita tecnologías vacías o repetidas. */
    private List<String> limpiar(List<String> tecnologias) {
        if (tecnologias == null) return List.of();
        return tecnologias.stream()
                .filter(t -> t != null && !t.isBlank())
                .map(String::trim)
                .distinct()
                .toList();
    }
}
