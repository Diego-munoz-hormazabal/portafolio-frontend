# Guía para la Presentación N° 3 y el video

Qué mostrar y qué decir en cada indicador, con los archivos exactos del proyecto.

---

## IE3.1.2 · Backend conectado a BD, lógica de negocio y modelos (12%)

**Mostrar:** `backend/src/main/resources/application.properties` y HeidiSQL (Laragon) con las tablas.

**Explicar:**
- Conexión a **MySQL de Laragon** (`localhost:3306`, usuario `root`, base `portafolio_db`). Con `createDatabaseIfNotExist=true` la BD se crea sola y con `ddl-auto=update` Hibernate crea/actualiza las tablas desde las entidades.
- **Modelos (`model/`)**: `Usuario`, `Noticia`, `Proyecto`, `Mensaje`, enum `Rol`.
  - Relación **1 a N**: `Proyecto` → `proyecto_tecnologias` (`@ElementCollection`).
  - Relación **N a 1**: `Mensaje` → `Usuario` (`@ManyToOne`, columna `usuario_id`).
  - Validaciones con `@NotBlank`, `@Email`, `@Size`.
- **Capas:** `Controller` (HTTP) → `Service` (reglas de negocio) → `Repository` (JPA, consultas).
- **Reglas de negocio** (en `service/`):
  - Al registrarse el rol siempre es **USER** (`AuthService.registrar`).
  - La **fecha** y el **autor** de una noticia los pone el servidor, tomando el autor del JWT (`NoticiaService.crear`).
  - Un ADMIN **no puede cambiar su propio rol ni borrarse**, y siempre debe quedar **al menos un ADMIN** (`UsuarioService`).
  - Si se borra un usuario, sus mensajes quedan como anónimos (no se pierden).
  - Contraseñas guardadas con **BCrypt** (`SecurityConfig.passwordEncoder`).
- `spring.jpa.show-sql=true` muestra en consola el SQL que se ejecuta: úsalo en el video como evidencia.

## IE3.2.3 · API REST con Spring Boot, CRUD y Swagger (12%)

**Mostrar:** http://localhost:8080/swagger-ui.html

**Explicar:**
- Controllers con `@RestController`, verbos HTTP: `GET` (leer), `POST` (crear → 201), `PUT` (actualizar), `DELETE` (eliminar → 204).
- CRUD completo de **noticias** y **proyectos**; mensajes (crear / listar / eliminar / mis mensajes); usuarios (listar / cambiar rol / eliminar).
- Errores uniformes `{ "error": "..." }` con códigos 400, 401, 403, 404, 409 (`GlobalExceptionHandler`).
- **Demo en Swagger:**
  1. `POST /api/auth/login` con `admin/1234` → copiar `token`.
  2. Botón **Authorize** → pegar token.
  3. `POST /api/noticias` → 201. Repetir con el token de `user` → **403**. Sin token → **401**.

## IE3.2.4 · Integración backend + frontend mediante API REST (10%)

**Mostrar:** `frontend/src/services/api.js` y `services/index.js`, y la pestaña **Network** del navegador (F12).

**Explicar el flujo de datos:**
1. Un componente React (ej. `Noticias.jsx`) llama a `noticiasService.listar()`.
2. La petición sale por la instancia de **axios** (`baseURL` = `VITE_API_URL`, por defecto `http://localhost:8080/api`). El **interceptor de request** agrega `Authorization: Bearer <token>` si hay sesión.
3. Spring Boot recibe la petición → **CORS** la permite (`app.cors.origins`) → `JwtAuthFilter` → `SecurityConfig` → Controller → Service → Repository → **MySQL**.
4. La respuesta vuelve en **JSON**, React actualiza el estado (`useState`) y re-renderiza.
5. El **interceptor de response** transforma los errores del backend (`{ error }`) en mensajes que se muestran en alertas; si llega un 401 con sesión, cierra la sesión automáticamente.
- Todo lo que antes estaba en `localStorage`/JSON estáticos (noticias, proyectos, mensajes) ahora viene de la BD.

## IE3.3.4 · Autenticación con roles y JWT (10%)

**Mostrar:** `security/JwtService.java`, `security/JwtAuthFilter.java`, `config/SecurityConfig.java`. Pegar un token en https://jwt.io para ver el payload.

**Explicar:**
- **Login:** `AuthService.login` busca el usuario en la BD, compara la clave con BCrypt y genera un JWT firmado (HS256) con `sub` (usuario), `rol`, `iat` y `exp` (1 hora).
- **Cada petición:** `JwtAuthFilter` lee el header `Authorization`, valida firma y expiración, saca el usuario y el rol del token y los registra en Spring Security (`ROLE_ADMIN` / `ROLE_USER`).
- **Renovación del token:** `POST /api/auth/refresh` recibe un JWT aún vigente y devuelve uno nuevo con nueva expiración (`AuthService.renovar`). El frontend lo llama solo, 2 minutos antes de que venza.
- **Autorización:** reglas por URL y método HTTP en `SecurityConfig` (`permitAll`, `hasRole("ADMIN")`, `hasAnyRole("USER","ADMIN")`).
- API **STATELESS**: no hay sesión en el servidor, por eso CSRF está deshabilitado.
- Respuestas: sin token o token expirado/falso → **401**; con token pero rol insuficiente → **403**.
- Test `SeguridadApiTest`: listar es público (200), login correcto (200) y crear sin token (401).

## IE3.3.5 · Gestión de sesiones en el frontend (8%)

**Mostrar:** `frontend/src/auth/session.js` y `auth/AuthProvider.jsx`; DevTools → Application → Local Storage.

**Explicar:**
- Al hacer login se guarda `{ token, username, rol }` en `localStorage` (clave `portafolio_session`). **Nunca la contraseña.**
- **Persistencia:** al recargar (F5) la sesión se restaura sola.
- **Expiración y renovación:** se lee el `exp` del JWT; 2 minutos antes de vencer se pide un token nuevo a `/api/auth/refresh` (renovación automática). Si ya venció, la sesión se borra al cargar la página.
- **Respuesta 401 del backend** con sesión (token vencido o inválido) → el interceptor de axios avisa, se cierra la sesión y se muestra "Tu sesión expiró".
- **Cerrar sesión:** borra el token del navegador.
- **Seguridad:** el frontend solo decodifica el token para la interfaz; quien valida la firma es el backend. Riesgo conocido de `localStorage` = XSS (React escapa el contenido por defecto, no se usa `dangerouslySetInnerHTML`). Alternativa más robusta: cookie `HttpOnly`.
- Context API (`AuthContext` + `useAuth`) comparte la sesión con toda la app.

## IE3.3.6 · Restricciones de acceso en el frontend según rol (8%)

**Mostrar:** `components/ProtectedRoute.jsx`, `components/SoloRol.jsx`, `components/CustomNavbar.jsx`, `App.jsx`.

**Explicar:**
- `ProtectedRoute`: sin sesión → `/login` (y luego vuelve a donde quería ir); rol no permitido → `/no-autorizado` (403).
- Rutas: público (`/`, `/categorias`, `/login`, `/registro`), USER+ADMIN (`/mi-cuenta`), solo ADMIN (`/admin/*`).
- `SoloRol` oculta botones (ej. "Editar" noticia solo para ADMIN).
- El **menú cambia** según rol: visitante / USER (Mi cuenta) / ADMIN (Panel Admin + badge).
- **Idea clave:** el frontend restringe por experiencia de usuario, pero la seguridad real está en el backend: aunque alguien edite el `localStorage` y ponga `rol: ADMIN`, la API responde 403 porque el rol viene dentro del JWT firmado, y si alguien lo modifica la firma deja de ser válida.

---

## Guion del video (≈ 8 minutos)

| Min | Qué hacer | Qué decir |
|---|---|---|
| 0:00 | Mostrar estructura del repo y Laragon iniciado | "Proyecto full stack: React + Spring Boot + MySQL en Laragon." |
| 0:45 | HeidiSQL: tablas `usuarios`, `noticias`, `mensajes`... (contraseñas con hash) | Modelos, relaciones, BCrypt. |
| 1:30 | Arrancar backend, mostrar el SQL en consola | Conexión a BD, DataLoader. |
| 2:00 | Swagger: login admin → Authorize → crear noticia (201). Token user → 403. Sin token → 401 | CRUD + documentación + JWT. |
| 3:30 | jwt.io: pegar token y ver `sub`, `rol`, `exp` | Estructura del JWT y firma. |
| 4:00 | Frontend como visitante: noticias/proyectos cargan desde la API (F12 → Network) | Flujo de datos front → API → BD. |
| 4:45 | Intentar entrar a `/#/admin` sin sesión → redirige a login | Restricción por ruta. |
| 5:00 | Registrarse como usuario nuevo → Mi cuenta → enviar mensaje → aparece en "mis mensajes" | Rol USER, mensaje asociado al usuario. |
| 5:45 | Con USER intentar `/#/admin` → página 403. Mostrar menú sin "Panel Admin" | Restricciones por rol en frontend. |
| 6:15 | Login admin → Panel: crear/editar/eliminar noticia, ver mensajes, cambiar rol de un usuario | CRUD integrado + gestión de roles. |
| 7:15 | DevTools → Local Storage: sesión guardada; F5 mantiene sesión; borrar token → sale | Persistencia y seguridad de sesión. |
| 7:45 | Refrescar HeidiSQL y mostrar los cambios en la BD | Evidencia de persistencia real. |
