# Vuelos JP — Sistema de Reservas de Vuelos

Examen práctico de **Lenguaje de Programación II** (UPeU).
Implementa un sistema completo de reservas de vuelos con **backend propio
en Java Spring Boot + PostgreSQL (Docker)** y **frontend en Angular 18**,
cumpliendo al 100% el contrato del API definido por el docente.

> Referencia del docente:
> [examen.md](https://github.com/pacifi/vuelos/blob/main/examen.md) ·
> [README.md (API)](https://github.com/pacifi/vuelos/blob/main/README.md)

---

## Estructura del repositorio

```
.
├── vuelos_api_java/      Backend Spring Boot 3 + PostgreSQL (Docker)
│   ├── docker-compose.yml
│   ├── src/main/java/pe/edu/upeu/vuelos_api/
│   │   ├── controller/     Endpoints REST
│   │   ├── service/        Lógica de negocio
│   │   ├── repository/     JPA + JPQL
│   │   ├── entity/         Modelo de datos (5 entidades)
│   │   ├── dto/            DTOs request/response
│   │   ├── exception/      Manejo global de errores (404, validaciones)
│   │   ├── config/         CORS y serialización Jackson
│   │   └── seed/           Carga inicial de 30 vuelos + 3 equipajes
│   └── src/main/resources/
│       ├── application.yaml
│       └── seed/           Snapshot real de la API del docente
└── vuelos_frontend/      Frontend Angular 18 (standalone, lazy loading)
    └── src/
        ├── app/
        │   ├── core/        Modelos + servicios HTTP
        │   ├── pages/
        │   │   ├── reserva/      Ruta 1: wizard de 3 pasos
        │   │   ├── mis-reservas/ Lista de todas las reservas
        │   │   └── buscar/       Ruta 2: búsqueda con manejo 404
        │   └── shared/      Spinner + toast
        └── environments/    URLs del API
```

---

## Cómo ejecutar

### Requisitos previos

- Docker Desktop encendido
- Java 21+ (se autoinstala por Gradle toolchain si no lo tienes)
- Node.js 18+ y npm

### 1) Levantar la base de datos

```bash
cd vuelos_api_java
docker compose up -d
```

Esto arranca PostgreSQL en `localhost:5433` y Adminer en `http://localhost:8091`
(usuario `postgres`, password `123456`, DB `vuelos_db`).

### 2) Arrancar el backend

```bash
cd vuelos_api_java
./gradlew bootRun      # Linux/Mac
.\gradlew.bat bootRun  # Windows
```

API disponible en `http://localhost:8081/api/`.
En el primer arranque, el seeder carga **30 vuelos reales (LATAM)** y
**3 tipos de equipaje** idénticos a los del backend del docente.

### 3) Arrancar el frontend

```bash
cd vuelos_frontend
npm install            # solo la primera vez
npm start
```

App en `http://localhost:4200`.

---

## Endpoints del API

| Método | Ruta                                                      | Descripción                                |
|--------|-----------------------------------------------------------|--------------------------------------------|
| GET    | `/api/vuelos/?order=numero\|fecha`                        | Lista 30 vuelos                            |
| GET    | `/api/equipajes/`                                         | Lista 3 tipos de equipaje                  |
| GET    | `/api/reservas/`                                          | Lista todas las reservas (expandidas)      |
| POST   | `/api/reservas/`                                          | Crea reserva (calcula total server-side)   |
| GET    | `/api/reservas/buscar/?documento=X&numero_vuelo=Y`        | Busca reserva (404 si no existe)           |
| POST   | `/api/reservas/buscar-post/`                              | Igual que la anterior pero con body JSON   |

Formato 100% compatible con el backend de referencia del docente
(`https://vuelos-api.multicomp.pe/api/`).

---

## Cobertura del examen (10/10)

| # | Criterio                                                  | Implementación                                                     |
|---|-----------------------------------------------------------|--------------------------------------------------------------------|
| 1 | Listado de 30 vuelos                                      | `pages/reserva/` paso 1                                            |
| 2 | Orden `?order=numero\|fecha`                              | Botones que reejecutan la petición                                 |
| 3 | Selección de vuelo + cantidad de pasajeros                | `seleccionarVuelo()` + control `cantidad`                          |
| 4 | Cotización en vivo (frontend)                             | `computed totalEstimado()` reactivo al form                        |
| 5 | Formulario dinámico de N pasajeros                        | `FormArray` regenerado por `regenerarPasajeros(n)`                 |
| 6 | Equipaje opcional desde `/api/equipajes/`                 | `equipajeArray(i)` + `agregarEquipaje(i)`                          |
| 7 | `POST /api/reservas/` con payload anidado                 | `confirmarReserva()`                                               |
| 8 | Boleta con **total oficial del backend**                  | Paso 3 muestra `b.total`                                           |
| 9 | Búsqueda con `GET /api/reservas/buscar/`                  | `pages/buscar/` con manejo de form reactivo                        |
| 10| 404 sin pantalla en blanco + alerta de días restantes     | `catchError` distingue 404 + `computed diasRestantes` con colores  |

### Bonus añadidos (no exigidos)

- Backend propio en **Spring Boot + PostgreSQL en Docker** (el examen permitía usar el del docente).
- Página extra **"Mis reservas"** con filtro local por número, pasajero, documento, origen, destino y código.
- Endpoint extra **`POST /api/reservas/buscar-post/`** (punto 6 del README del docente).
- Cálculo y visualización de **duración del vuelo** en cada tarjeta.
- Boleta con sección **"Cómo encontrar esta reserva más tarde"** que muestra los datos para buscarla.

---

## Stack técnico

**Backend**
- Java 21 (autoprovisionado por Gradle toolchain)
- Spring Boot 3.5 (Web, Data JPA, Validation)
- PostgreSQL 16 en Docker
- Lombok
- Jackson con serialización personalizada de `BigDecimal` (formato DRF: `"245.00"`)

**Frontend**
- Angular 18 (standalone components)
- Angular Router con lazy loading (`loadComponent`)
- Reactive Forms con `FormArray` anidado
- Angular Signals + `computed`
- HttpClient + RxJS
- Tailwind CSS 3

---

## Autor

**Yasen Cutipa Mayhua** — UPeU
Asignatura: Lenguaje de Programación II
Docente: Ing. Bonnier Nilss Mamani Larico
