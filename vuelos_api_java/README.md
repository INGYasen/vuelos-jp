# vuelos_api_java

Backend propio en **Spring Boot 3 + PostgreSQL (Docker)** que expone la misma
API que pide el examen de Lenguaje de Programacion II (sistema de reservas de
vuelos). Esta hecho para que el frontend en Angular (`../vuelos_frontend`) lo
consuma localmente sin depender del backend desplegado por el docente.

## Stack

- Java 21 (auto-provisionado por Gradle toolchain)
- Spring Boot 3.5
- Spring Data JPA
- PostgreSQL 16 en Docker (puerto **5433** para no chocar con otros proyectos)
- Adminer en `http://localhost:8091` (para inspeccionar la BD)
- API en `http://localhost:8081/api`

## Endpoints (compatibles con el README del docente)

| Metodo | Ruta                                              | Descripcion                              |
|--------|---------------------------------------------------|------------------------------------------|
| GET    | `/api/vuelos/?order=numero`                       | Lista vuelos ordenados por numero        |
| GET    | `/api/vuelos/?order=fecha`                        | Lista vuelos ordenados por fecha_salida  |
| GET    | `/api/equipajes/`                                 | Lista tipos de equipaje                  |
| POST   | `/api/reservas/`                                  | Crea reserva (calcula `total`)           |
| GET    | `/api/reservas/`                                  | Lista todas las reservas                 |
| GET    | `/api/reservas/buscar/?documento=X&numero_vuelo=Y`| Busca reserva (404 si no existe)         |

Errores 404 devuelven `{"detail": "..."}` igual que DRF.

## Como ejecutar

```powershell
cd vuelos_api_java
docker compose up -d           # levanta PostgreSQL en 5433
.\gradlew.bat bootRun          # arranca el backend en 8081
```

Al primer arranque se crean automaticamente:

- **3 equipajes** (mano 10kg, mediana 23kg, grande 32kg)
- **30 vuelos** con rutas peruanas reales y fechas futuras

## Configuracion del frontend

En `../vuelos_frontend/src/environments/environment.ts` apunta a:

```ts
apiBaseUrl: 'http://localhost:8081/api'
```
