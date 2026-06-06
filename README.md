# CRUD de Contactos — Spring Boot + React + PostgreSQL + Docker

Aplicación fullstack para gestionar contactos (nombre, apellido, email, teléfono).

## Estructura del proyecto

```
sem11-docker-java/
├── backend/          # API REST con Spring Boot 3 + JPA
├── frontend/         # SPA con React + Vite
├── docker-compose.yml
└── README.md
```

## Servicios

| Servicio  | Tecnología       | Puerto |
|-----------|------------------|--------|
| db        | PostgreSQL 17    | 5432   |
| backend   | Spring Boot 3    | 9000   |
| frontend  | React + nginx    | 8000   |

## Requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y corriendo

## Levantar todo con Docker Compose

```bash
# Desde la raíz del proyecto
docker-compose up --build
```

> La primera vez tarda varios minutos: descarga imágenes, compila el JAR con Maven y construye la app React.

### Acceso

| Recurso          | URL                        |
|------------------|----------------------------|
| Frontend (UI)    | http://localhost:8000      |
| API REST         | http://localhost:9000/api/contactos |

## Detener los servicios

```bash
docker-compose down
```

Para eliminar también el volumen de datos de PostgreSQL:

```bash
docker-compose down -v
```

## Variables de entorno (opcionales)

Crea un archivo `.env` en la raíz para personalizar las credenciales:

```env
POSTGRES_DB=contactos_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
```

## Endpoints de la API

| Método | Ruta                          | Descripción              |
|--------|-------------------------------|--------------------------|
| GET    | `/api/contactos`              | Listar todos             |
| GET    | `/api/contactos/{id}`         | Obtener por ID           |
| POST   | `/api/contactos`              | Crear contacto           |
| PUT    | `/api/contactos/{id}`         | Actualizar contacto      |
| DELETE | `/api/contactos/{id}`         | Eliminar contacto        |

### Body de ejemplo (JSON)

```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan.perez@example.com",
  "telefono": "999888777"
}
```

## Desarrollo local (sin Docker)

### Backend

```bash
# Requiere Java 17+, Maven y PostgreSQL corriendo en localhost
cd backend
mvn spring-boot:run
```

### Frontend

```bash
# Requiere Node 18+
cd frontend
npm install
npm run dev
```

> El proxy de Vite redirige automáticamente `/api` → `http://localhost:9000`, por lo que no necesitas configurar nada extra.

## Arquitectura de red Docker

```
Browser
  │
  ├── http://localhost:8000  →  frontend (nginx)
  │                                  │
  │                          nginx proxy /api
  │                                  │
  └── http://localhost:9000  →  backend (Spring Boot)
                                     │
                              JDBC connection
                                     │
                                  db (PostgreSQL)
```

Los tres servicios comparten la red `app_network` y se comunican por nombre de servicio.
