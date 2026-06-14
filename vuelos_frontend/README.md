# Vuelos JP - Frontend de Reservas de Vuelos

Aplicacion SPA en **Angular 18 (standalone components)** que consume la API REST
del proyecto `vuelos_api_java` (backend propio en Spring Boot + PostgreSQL),
implementando exactamente los mismos endpoints que la API de referencia del docente
(`https://vuelos-api.multicomp.pe/api/`).

> Proyecto del examen practico - Lenguaje de Programacion II (UPeU).

---

## Como ejecutar

```bash
# 1) Backend + base de datos (en ../vuelos_api_java)
cd ../vuelos_api_java
docker compose up -d         # PostgreSQL en localhost:5433
./gradlew bootRun            # API en http://localhost:8081/api

# 2) Frontend
cd ../vuelos_frontend
npm install                  # solo la primera vez
npm start                    # http://localhost:4200
```

---

## Estructura del proyecto

```
src/
├── app/
│   ├── app.component.{ts,html,scss}   Layout principal (header + router-outlet + footer)
│   ├── app.config.ts                  Providers (HttpClient, Router)
│   ├── app.routes.ts                  Definicion de las 2 rutas con lazy loading
│   ├── core/
│   │   ├── models/
│   │   │   ├── vuelo.model.ts
│   │   │   ├── equipaje.model.ts
│   │   │   └── reserva.model.ts
│   │   └── services/
│   │       ├── vuelos.service.ts      GET /api/vuelos/?order=...
│   │       ├── equipajes.service.ts   GET /api/equipajes/
│   │       ├── reservas.service.ts    POST /api/reservas/, GET /api/reservas/buscar/
│   │       └── toast.service.ts       Notificaciones globales
│   ├── shared/
│   │   ├── spinner/spinner.component.ts
│   │   └── toast/toast.component.ts
│   └── pages/
│       ├── reserva/                   Ruta 1 (wizard de 3 pasos)
│       └── buscar/                    Ruta 2
├── environments/
│   ├── environment.ts                 apiBase (default: http://localhost:8081/api)
│   └── environment.prod.ts
├── styles.scss                        Tailwind base + componentes utiles
├── index.html
└── public/                            logo.svg, favicon.svg
```

---

## Cobertura del examen

### Ruta 1 - Proceso de reserva (`/reserva`)

| # | Criterio | Donde esta implementado |
|---|----------|--------------------------|
| 1 | Listado de 30 vuelos desde `GET /api/vuelos/` | `reserva.component.ts -> cargarVuelos()` |
| 2 | Ordenamiento `?order=numero` / `?order=fecha` | Botones que llaman a `cambiarOrden()` |
| 3 | Seleccion de vuelo + cantidad de pasajeros | `seleccionarVuelo()`; control `cantidad` del form |
| 4 | Cotizacion en vivo (frontend) | `computed totalEstimado()` reactivo al form |
| 5 | Formulario dinamico de N pasajeros | `FormArray pasajeros` regenerado por `regenerarPasajeros(n)` |
| 6 | Selector de equipaje desde `GET /api/equipajes/` | `equipajeArray(i)` + `agregarEquipaje(i)` |
| 7 | `POST /api/reservas/` con payload anidado | `confirmarReserva()` arma el body con la estructura exacta |
| 8 | Vista de boleta con total OFICIAL del backend | Paso `boleta` muestra `b.total` recibido del POST |
| + | Calculo de duracion del vuelo | helper `duracion(v)` que resta fecha_llegada - fecha_salida |

### Ruta 2 - Busqueda de reserva (`/buscar`)

| # | Criterio | Donde esta implementado |
|---|----------|--------------------------|
| 9 | Formulario documento + numero de vuelo -> `GET /api/reservas/buscar/` | `buscar.component.ts -> buscar()` |
| 10 | Manejo de 404 + alerta de dias restantes | `catchError` distingue 404 y `computed diasRestantes()` con color |

---

## Stack tecnico

| Libreria | Para que |
|---|---|
| Angular 18 (standalone) | Framework principal |
| Angular Router | 2 rutas con lazy loading (`loadComponent`) |
| Reactive Forms + FormArray | Formulario dinamico de N pasajeros y su equipaje |
| Angular Signals + computed | Estado reactivo y cotizacion en vivo |
| HttpClient | Consumo de la API REST |
| Tailwind CSS 3 | Estilos modernos sin escribir CSS manual |
| RxJS (catchError, finalize) | Manejo de errores y cleanup |
