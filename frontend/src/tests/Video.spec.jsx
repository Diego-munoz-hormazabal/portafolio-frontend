import { render, screen } from '@testing-library/react';
import VideoPresentacion from '../components/VideoPresentacion';
import { esArchivoDeVideo, tipoDeVideo, urlEmbebida } from '../utils/video';

describe('Video embebido', () => {
  it('urlEmbebida convierte enlaces de YouTube al formato embed sin cookies', () => {
    const esperado = 'https://www.youtube-nocookie.com/embed/abc123XYZ_-';
    expect(urlEmbebida('https://www.youtube.com/watch?v=abc123XYZ_-')).toBe(esperado);
    expect(urlEmbebida('https://youtu.be/abc123XYZ_-')).toBe(esperado);
    expect(urlEmbebida('https://www.youtube.com/embed/abc123XYZ_-')).toBe(esperado);
    expect(urlEmbebida('https://www.youtube.com/watch?list=x&v=abc123XYZ_-')).toBe(esperado);
    expect(urlEmbebida('')).toBe('');
    expect(urlEmbebida('https://vimeo.com/1')).toBe('');
  });

  it('muestra un iframe accesible (con title) dentro de un contenedor responsivo', () => {
    render(<VideoPresentacion url="https://youtu.be/abc123XYZ_-" titulo="Demo del proyecto" />);
    const iframe = screen.getByTitle('Demo del proyecto');
    expect(iframe.tagName).toBe('IFRAME');
    expect(iframe.getAttribute('src')).toContain('/embed/abc123XYZ_-');
    expect(iframe.parentElement.className).toContain('ratio-16x9');
    expect(screen.getByText('Ver el video en una pestaña nueva').getAttribute('href')).toBe('https://youtu.be/abc123XYZ_-');
  });

  it('reconoce archivos de video propios y su tipo MIME', () => {
    expect(esArchivoDeVideo('/video/demo.webm')).toBeTrue();
    expect(esArchivoDeVideo('/video/demo.MP4?v=2')).toBeTrue();
    expect(esArchivoDeVideo('https://youtu.be/abc123XYZ_-')).toBeFalse();
    expect(esArchivoDeVideo(undefined)).toBeFalse();
    expect(tipoDeVideo('/video/demo.webm')).toBe('video/webm');
    expect(tipoDeVideo('/video/demo.mp4?v=2')).toBe('video/mp4');
  });

  it('un archivo propio se muestra con <video> accesible: controles y subtítulos en español', () => {
    render(<VideoPresentacion url="/video/demo.webm" subtitulos="/video/demo.vtt" titulo="Demo del proyecto" />);
    const video = document.querySelector('video');
    expect(video).not.toBeNull();
    expect(video.hasAttribute('controls')).toBeTrue();
    expect(video.getAttribute('aria-label')).toBe('Demo del proyecto');
    expect(video.getAttribute('preload')).toBe('metadata');
    expect(video.querySelector('source').getAttribute('type')).toBe('video/webm');
    const pista = video.querySelector('track');
    expect(pista.getAttribute('kind')).toBe('captions');
    expect(pista.getAttribute('srclang')).toBe('es');
    expect(pista.getAttribute('src')).toBe('/video/demo.vtt');
    expect(video.parentElement.className).toContain('ratio-16x9');
    expect(document.querySelector('iframe')).toBeNull();
  });

  it('sin URL muestra un aviso en lugar del reproductor', () => {
    render(<VideoPresentacion url="" />);
    expect(document.querySelector('iframe')).toBeNull();
    expect(screen.getByText(/estará disponible pronto/)).toBeTruthy();
  });
});
