# SiePrep Gestión — Frontend Vue 3 + TypeScript

Aplicación web de gestión escolar (productos y pedidos) como laboratorio técnico para la vacante Desarrollador Web Full Stack (Node.js + Vue.js) en SieWeb.

Consume el backend NestJS existente Evadel Hub (backend/api), sin modificarlo.

## Stack
- Vue 3 (Composition API, script setup)
- TypeScript
- Vite
- Vue Router (rutas anidadas + guards)
- Pinia (stores por dominio)
- Fetch API nativo (wrapper en src/services/http.ts)
- JWT (Authorization: Bearer, almacenado en localStorage)
- Vitest + @vue/test-utils + jsdom
- CSS puro con variables

## Requisitos previos
- Node.js 20+
- Backend Evadel Hub corriendo en http://localhost:3000
- PostgreSQL 18 con base evadel_db

## Como levantar
### 1. Backend (otra terminal)
cd "C:\proyects\Personal Proyects\evadel-hub\backend\api"
npm run start:dev

Debe responder GET http://localhost:3000 -> Hello World!

### 2. Frontend
cd "C:\proyects\Personal Proyects\siewebtraining\sieprep-web"
npm install
npm run dev

Abre http://localhost:5173.

### 3. Tests
npm run test
npm run test:watch
npm run test:cov

## Variables de entorno
.env (no se commitea):
VITE_API_URL=http://localhost:3000

## Endpoints consumidos
- POST /auth/register
- POST /auth/login
- GET /auth/me
- GET /products
- POST /products
- PATCH /products/:id
- DELETE /products/:id
- GET /orders
- POST /orders
- PATCH /orders/:code/status
- DELETE /orders/:code

## Decisiones tecnicas
Ver docs/DECISIONES.md.

- JWT en localStorage + Bearer (alineado con backend stateless; XSS documentado)
- Fetch nativo en lugar de Axios
- Rutas anidadas con AppLayout
- Stores por dominio (auth, products, orders)
- Filtros/paginacion en cliente (backend sin query params) -> deuda tecnica
- 401 global -> logout + redirect a /login
- Guard de ruta solo UX; autorizacion real en backend
- Pedidos: solo cambio de estado (contrato actual)

## Deuda tecnica
- Migrar filtros/paginacion a server-side (DTO query + where/skip/take)
- PATCH /orders/:code para editar cliente/total
- Logout/refresh token en backend
- Tests de ProductsView, OrdersView, DashboardView
- Empaquetado movil con Apache Cordova (pendiente)
- Reemplazar window.confirm por modal accesible
- CSP estricta y sanitizacion (mitigacion XSS)