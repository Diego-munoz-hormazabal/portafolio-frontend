import { Container } from 'react-bootstrap';
import { esArchivoDeVideo, tipoDeVideo, urlEmbebida } from '../utils/video';

/**
 * Video embebido y accesible. Acepta dos tipos de URL:
 *
 *  1. Archivo propio (.webm / .mp4 en public/video): etiqueta HTML5 <video> con
 *     - controls: botones de reproducir, volumen y pantalla completa;
 *     - <track kind="captions">: subtítulos en español (archivo .vtt) para personas sordas
 *       o para ver el video sin audio;
 *     - preload="metadata": no descarga el video completo hasta que se reproduce.
 *  2. Enlace de YouTube: <iframe> con "title" y carga diferida (loading="lazy").
 *
 * En ambos casos el contenedor "ratio ratio-16x9" de Bootstrap lo hace responsivo y
 * <figcaption> describe el contenido y ofrece un enlace directo.
 * Si no hay URL configurada, muestra un aviso en lugar del reproductor.
 */
function VideoPresentacion({
  url,
  subtitulos,
  titulo = 'Video de presentación',
  descripcion = 'Recorrido por las funciones del portafolio.',
}) {
  const esArchivo = esArchivoDeVideo(url);
  const embebida = esArchivo ? '' : urlEmbebida(url);

  let reproductor = null;
  if (esArchivo) {
    reproductor = (
      <video controls preload="metadata" playsInline aria-label={titulo}>
        <source src={url} type={tipoDeVideo(url)} />
        {subtitulos && <track kind="captions" src={subtitulos} srcLang="es" label="Español" default />}
        Tu navegador no puede reproducir este video. <a href={url}>Descárgalo aquí</a>.
      </video>
    );
  } else if (embebida) {
    reproductor = (
      <iframe
        src={embebida}
        title={titulo}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <section id="video" className="py-5" aria-labelledby="titulo-video">
      <Container className="contenedor-video">
        <h2 id="titulo-video" className="text-center mb-4 fw-bold">{titulo}</h2>
        {reproductor ? (
          <figure className="mb-0">
            <div className="ratio ratio-16x9 shadow rounded overflow-hidden bg-dark">{reproductor}</div>
            <figcaption className="text-muted text-center mt-2">
              {descripcion}{' '}
              <a href={url} target="_blank" rel="noreferrer">Ver el video en una pestaña nueva</a>
            </figcaption>
          </figure>
        ) : (
          <p className="text-muted text-center mb-0">El video de presentación estará disponible pronto.</p>
        )}
      </Container>
    </section>
  );
}

export default VideoPresentacion;
