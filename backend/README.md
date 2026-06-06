# Backend — API REST de Contactos (Spring Boot)

API REST CRUD construida con Spring Boot 3, Spring Data JPA y PostgreSQL 17.

## Tecnologías

- Java 17
- Spring Boot 3.2
- Spring Data JPA / Hibernate
- PostgreSQL 17
- Maven

## Arquitectura MVC

```
src/main/java/com/utec/contacts/
├── ContactosApplication.java       # Punto de entrada
├── entity/
│   └── Contacto.java               # Entidad JPA
├── repository/
│   └── ContactoRepository.java     # Capa de acceso a datos
├── service/
│   └── ContactoService.java        # Lógica de negocio
└── controller/
    └── ContactoController.java     # Endpoints REST
```

## Variables de entorno

| Variable      | Por defecto   | Descripción               |
|---------------|---------------|---------------------------|
| `DB_HOST`     | `db`          | Host de PostgreSQL        |
| `DB_PORT`     | `5432`        | Puerto de PostgreSQL      |
| `DB_NAME`     | `contactos_db`| Nombre de la base de datos|
| `DB_USER`     | `postgres`    | Usuario de la BD          |
| `DB_PASSWORD` | `postgres`    | Contraseña de la BD       |

## Endpoints

| Método | Ruta                    | Descripción              |
|--------|-------------------------|--------------------------|
| GET    | `/api/contactos`        | Listar todos             |
| GET    | `/api/contactos/{id}`   | Obtener por ID           |
| POST   | `/api/contactos`        | Crear contacto           |
| PUT    | `/api/contactos/{id}`   | Actualizar contacto      |
| DELETE | `/api/contactos/{id}`   | Eliminar contacto        |

## Ejecutar localmente (sin Docker)

### Requisitos
- Java 17+
- Maven 3.9+
- PostgreSQL 17 corriendo en localhost:5432

### Pasos

```bash
# 1. Crear la base de datos
psql -U postgres -c "CREATE DATABASE contactos_db;"

# 2. Configurar variables de entorno (o dejar los valores por defecto)
export DB_HOST=localhost
export DB_USER=postgres
export DB_PASSWORD=postgres

# 3. Compilar y ejecutar
cd backend
mvn spring-boot:run
```

La API queda disponible en `http://localhost:9000`.

## Ejecutar con Docker (recomendado)

Ver el README principal en la raíz del proyecto.

## Ejemplo de body (JSON)

```json
{
  "nombre": "Juan",
  "apellido": "Pérez",
  "email": "juan.perez@example.com",
  "telefono": "999888777"
}
```
