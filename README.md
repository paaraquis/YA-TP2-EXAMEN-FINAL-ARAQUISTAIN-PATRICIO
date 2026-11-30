# Monitoreo de drones y zonas restringidas

API REST en Node.js y Express 5, con arquitectura en capas y persistencia en memoria.

## Cómo correrlo

```bash
npm install
npm start
```

El servidor queda en http://localhost:3000 (o en el puerto de la variable `PORT`). No necesita archivo `.env`.

## Endpoints

| Método | Ruta | Descripción | Éxito |
| --- | --- | --- | --- |
| POST | `/drones` | Guarda o actualiza un dron y devuelve la alerta si corresponde | 201 |
| GET | `/drones` | Lista los drones con su última posición, altura y fecha | 200 |

Si el body no es válido, `POST /drones` responde 400 con `{ "guardado": false }` y no modifica datos.

## Estructura

```
index.js                 arranque y orden de middlewares
config/                  puerto
container/container.js   arma y conecta todas las capas
routes/                  URL, verbo y validación
controllers/             capa HTTP
usecases/                reglas de negocio
models/                  distancia Haversine y regla de alerta
dao/                     drones y zonas en memoria
schemas/                 validación con Zod
middlewares/             validate, notFound, errorHandler
errors/AppError.js       error con status HTTP
```