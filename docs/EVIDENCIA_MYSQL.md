# Evidencia: backend conectado a MySQL (Laragon)

Prueba hecha el 06-12-2026 con **Laragon 6.0** (MySQL 8.0.30) en `localhost:3308`, usuario `root` sin contraseña,
y el backend arrancado **sin perfil H2** (configuración normal de `application.properties`).

## 1. Conexión y creación del esquema

Consola del backend al arrancar (extracto real):

```
HikariPool-1 - Added connection com.mysql.cj.jdbc.ConnectionImpl@10745a02
Hibernate: create table mensajes (id bigint not null auto_increment, correo varchar(150) not null, fecha date, mensaje varchar(4000) not null, nombre varchar(100) not null, usuario_id bigint, primary key (id)) engine=InnoDB
Hibernate: create table noticias (id bigint not null auto_increment, autor varchar(50), categoria varchar(50), contenido varchar(4000) not null, fecha date, titulo varchar(150) not null, primary key (id)) engine=InnoDB
Hibernate: create table proyecto_tecnologias (proyecto_id bigint not null, tecnologia varchar(50)) engine=InnoDB
Hibernate: create table proyectos (id bigint not null auto_increment, descripcion varchar(2000), imagen varchar(1000), link varchar(1000), titulo varchar(150) not null, primary key (id)) engine=InnoDB
Hibernate: create table usuarios (id bigint not null auto_increment, fecha_registro datetime(6), password varchar(255) not null, rol enum ('ADMIN','USER') not null, username varchar(50) not null, primary key (id)) engine=InnoDB
Hibernate: alter table mensajes add constraint FK... foreign key (usuario_id) references usuarios (id)
Hibernate: alter table proyecto_tecnologias add constraint FK... foreign key (proyecto_id) references proyectos (id)
Started PortafolioApplication in 3.605 seconds
>> Usuarios iniciales creados: admin/1234 (ADMIN) y user/1234 (USER)
```

- La base `portafolio_db` se creó sola (`createDatabaseIfNotExist=true`).
- Hibernate creó las tablas desde las entidades (`ddl-auto=update`).

## 2. Contenido de la base (consulta con el cliente `mysql` de Laragon)

```
mysql -h127.0.0.1 -P3308 -uroot portafolio_db
```

```
+-------------------------+
| Tables_in_portafolio_db |
+-------------------------+
| mensajes                |
| noticias                |
| proyecto_tecnologias    |
| proyectos               |
| usuarios                |
+-------------------------+

+----+----------+-------+--------------------+
| id | username | rol   | inicio_hash_bcrypt |
+----+----------+-------+--------------------+
|  1 | admin    | ADMIN | $2a$10$            |
|  2 | user     | USER  | $2a$10$            |
+----+----------+-------+--------------------+
```
Las contraseñas están guardadas con hash **BCrypt** (`$2a$10$...`), nunca en texto plano.

```
+----+------------------------------------------+-------------+------------+-------+
| id | titulo                                   | categoria   | fecha      | autor |
+----+------------------------------------------+-------------+------------+-------+
|  1 | Certificación en Frontend JS Completada  | Tecnología  | 2026-10-15 | admin |
|  2 | Participación en Hackathon Duoc UC       | Cultura     | 2026-10-02 | admin |
|  3 | Backend con Spring Boot y JWT            | Tecnología  | 2026-11-20 | admin |
|  5 | Prueba de persistencia en MySQL          | Tecnologia  | 2026-12-06 | admin |
+----+------------------------------------------+-------------+------------+-------+
```
- La noticia **5** se creó con `POST /api/noticias` (respuesta HTTP 201) y quedó guardada en MySQL. La fecha y el autor los asignó el servidor.
- El id **4** no existe porque esa noticia se creó, se editó y se **eliminó** desde el Panel Admin durante el recorrido automático (punto 3).

```
+----+--------------------------------+------------------------------------+
| id | titulo                         | tecnologias                        |
+----+--------------------------------+------------------------------------+
|  1 | Sistema de Gestión Académica   | React, Bootstrap, Node.js, Express |
|  2 | App de Monitoreo IoT           | React, Bootstrap, Chart.js         |
|  3 | Portafolio Personal FullStack  | React, Spring Boot, MySQL, JWT     |
+----+--------------------------------+------------------------------------+
```
Relación **1 a N** `proyectos` → `proyecto_tecnologias`.

```
+----------------------+-----------------------------+-----------------------+
| TABLE_NAME           | CONSTRAINT_NAME             | REFERENCED_TABLE_NAME |
+----------------------+-----------------------------+-----------------------+
| mensajes             | FKk3fkiphgt1u3m0klf763x4hdy | usuarios              |
| proyecto_tecnologias | FKhc3wb2yimg51oeku0tl2kp3x5 | proyectos             |
+----------------------+-----------------------------+-----------------------+
```
Claves foráneas: `mensajes.usuario_id` → `usuarios` (N a 1) y `proyecto_tecnologias.proyecto_id` → `proyectos`.

## 3. Recorrido completo frontend → API → MySQL

Con el backend en MySQL y el frontend en `http://localhost:5173`, se ejecutó:

```
cd frontend
PW_CHANNEL=chrome node e2e/capturas-manual.mjs <carpeta>
```

El script (Playwright, Chrome real) terminó sin errores (`25 pantallazos guardados`). Hace lo siguiente:
- registra un usuario nuevo y envía un mensaje con sesión iniciada;
- comprueba el 403 al entrar al panel como USER;
- inicia sesión como ADMIN y crea, edita y elimina una noticia;
- revisa proyectos, mensajes y usuarios en el panel, y Swagger.

Al final, el script borra el usuario y el mensaje de prueba, por eso la tabla `mensajes` queda con 0 filas.

## 4. Cómo repetir esta prueba

1. Abrir Laragon → **Start All** (MySQL en el puerto 3308: *Menu → MySQL → Port*, o `Port=3308` en `C:\laragon\usr\laragon.ini`).
2. Configurar `JWT_SECRET` (ver README) y ejecutar `1-iniciar-backend.bat`.
3. Ejecutar `2-iniciar-frontend.bat` y abrir http://localhost:5173.
4. Para ver los datos: botón **Database** de Laragon (abre HeidiSQL) o el cliente `mysql` del paso 2.
