# Portafolio Javier — Frontend (React)

Frontend del portafolio personal con noticias: **React 19 + Vite + React-Bootstrap + axios**.
Consume la API REST del backend (Spring Boot + MySQL + JWT con roles ADMIN / USER).

- **Repositorio del backend:** https://github.com/Diego-munoz-hormazabal/portafolio-backend
- Proyecto de la Evaluación Final Transversal de DSY1104 Desarrollo Fullstack II.

> Este repositorio se separó del repositorio integrado `eduardo9526/portafolio-personal` conservando
> **todo el historial de commits y sus autores**. El código está en la carpeta `frontend/`.

```
portafolio-frontend/
├── frontend/   → aplicación React (src/, pruebas en src/tests, karma.conf.cjs)
├── docs/       → ERS, manual de usuario, cobertura de testing, APIs, integración y guía de presentación
├── 2-iniciar-frontend.bat
├── 3-ejecutar-pruebas.bat   (Jasmine + Karma)
└── 4-grabar-video.bat       (recorrido automático con Playwright)
```

## Requisitos

| Herramienta | Versión |
|---|---|
| Node.js | 18 o superior |
| Google Chrome | para las pruebas con Karma (ChromeHeadless) |
| Backend | corriendo en http://localhost:8080 (ver el repositorio del backend) |

## Ejecutar

```bash
cd frontend
npm install
npm run dev
```

Abre http://localhost:5173 (o doble clic en `2-iniciar-frontend.bat`).

Si el backend no está en `localhost:8080`, crea `frontend/.env` con:

```
VITE_API_URL=http://IP:8080/api
```

Usuarios de prueba (los crea el backend al iniciar):

| Usuario | Clave | Rol |
|---|---|---|
| admin | 1234 | ADMIN |
| user | 1234 | USER |

## Pruebas (Jasmine + Karma)

```bash
cd frontend
npm test
```

Karma abre Chrome sin ventana, ejecuta las pruebas Jasmine de `src/tests/*.spec.js(x)` (122 pruebas)
y genera la cobertura en `frontend/coverage/html/index.html` (95 % de líneas). Detalle en
[docs/COBERTURA_TESTING.md](docs/COBERTURA_TESTING.md).

Otros comandos: `npm run lint`, `npm run build`.

## Rutas y permisos

| Ruta | Acceso |
|---|---|
| `/`, `/categorias`, `/noticias/:id`, `/login`, `/registro` | Público |
| `/mi-cuenta` | USER y ADMIN |
| `/admin`, `/admin/noticias/*`, `/admin/proyectos/*` | Solo ADMIN |

## Video de demostración

El inicio incluye un video real de la app (`frontend/public/video/`) con subtítulos en español.
Para grabar uno nuevo (con backend y frontend corriendo):

```bash
cd frontend
PW_CHANNEL=chrome npm run video
```
