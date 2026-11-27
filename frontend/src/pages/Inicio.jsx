import { Introduccion } from '../components/Introduccion';
import { Noticias } from '../components/Noticias';
import { Proyectos } from '../components/Proyectos';
import Contacto from '../components/Contacto';
import { SITIO } from '../config/sitio';

function Inicio() {
  return (
    <main>
      <Introduccion nombre={SITIO.nombre} descripcion={SITIO.descripcion} github={SITIO.github} foto={SITIO.foto} />
      <Noticias titulo="Últimas Noticias" limite={3} />
      <Proyectos titulo="Mis Proyectos" colorBadge="dark" />
      <Contacto titulo="Contáctame" textoBoton="Enviar mensaje" />
    </main>
  );
}

export default Inicio;
