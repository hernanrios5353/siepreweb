# Decisiones de arquitectura (ADR cortos)

## ADR-01 - JWT en localStorage vs cookie HttpOnly
Contexto: backend emite JWT stateless y el guard lee Authorization Bearer.
Decision: almacenar en localStorage y enviar como Authorization Bearer.
Consecuencias: compatible con backend; sin CSRF; vulnerable a XSS (mitigar con CSP y sanitizacion). Migracion futura a cookie HttpOnly + Secure + SameSite + CSRF + logout/refresh.

## ADR-02 - Fetch nativo vs Axios
Decision: wrapper propio sobre fetch en src/services/http.ts con HttpError e inyeccion de Authorization.
Consecuencias: sin dependencia extra; mas codigo propio a mantener.

## ADR-03 - Rutas anidadas con AppLayout
Decision: AppLayout como padre con RouterView hijo; dashboard/products/orders como children.
Consecuencias: layout montado una vez; guard aplica al grupo.

## ADR-04 - Filtros y paginacion en cliente
Contexto: GET /products y GET /orders no aceptan query params.
Decision: filtrar y paginar en cliente con computed + slice.
Consecuencias: no escala; deuda tecnica. Migracion: DTO query, where/skip/take en Prisma, contrato { data, total, page, limit }, debounce y estado en URL.

## ADR-05 - Stores por dominio con Pinia
Decision: auth, products, orders separados; servicios por dominio.
Consecuencias: responsabilidad unica; facil de testear.

## ADR-06 - Manejo global de 401
Decision: http.ts invoca onUnauthorized; main.ts hace logout + redirect a /login.
Consecuencias: UX consistente; sin refresh token (limitacion backend).

## ADR-07 - Testing con Vitest
Decision: Vitest + jsdom + @vue/test-utils; tests de formatters, http, auth.store, LoginView; vi.mock de vue-router.
Consecuencias: rapido (1.2s); falta cobertura de vistas CRUD.

## ADR-08 - No modificar backend salvo CORS
Decision: unico cambio backend fue anadir http://localhost:5173 a enableCors.
Consecuencias: cero riesgo de romper contratos; limitaciones documentadas como deuda.