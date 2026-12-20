# Diagnóstico: conexión Cordova Android ↔ Backend (SiePrep)

> Documento técnico de referencia. Describe el incidente real ocurrido al probar el APK de SiePrep en BlueStacks, el diagnóstico realizado y la solución aplicada.
>
> **Nota:** el hostname de Cloudflare Quick Tunnel utilizado durante la solución es temporal. No debe considerarse una URL de producción.

## 1. Arquitectura involucrada

| Capa | Tecnología |
|---|---|
| Frontend web | Vue 3 + TypeScript + Vite + Pinia + Vue Router |
| Aplicación móvil | Apache Cordova 13 (Android) |
| Backend | NestJS 12 + Prisma 7 + PostgreSQL 18 |
| Exposición temporal del backend | Cloudflare Quick Tunnel (`cloudflared`) |
| Emulador de pruebas | BlueStacks |
| CI/CD | GitHub Actions (`Android Debug Build`) |
| Repositorio frontend | `hernanrios5353/siepreweb` |

Flujo de comunicación durante las pruebas:

```text
APK (WebView Cordova)
       |
       | fetch HTTPS
       v
Cloudflare Quick Tunnel
       |
       v
http://localhost:3000 (NestJS)
       |
       v
PostgreSQL (evadel_db)
```

## 2. Problema original

Al intentar iniciar sesión desde el APK instalado en BlueStacks, aparecía el siguiente mensaje:

```text
Sin conexión con el servidor.
Detalle: TypeError: Failed to fetch
```

El runtime inicialmente reportaba:

```json
{
  "origin": "https://localhost",
  "protocol": "https:",
  "platform": "unknown",
  "online": true
}
```

En el navegador web, ejecutando el frontend mediante `npm run dev` en `http://localhost:5173`, el inicio de sesión funcionaba correctamente.

El problema estaba relacionado con la comunicación entre la aplicación Android y el backend, no con el funcionamiento general del login web.

## 3. Cronología del diagnóstico

1. Se verificó que NestJS respondiera correctamente en `http://localhost:3000`.
2. Se verificó el acceso al backend mediante la IP LAN `192.168.18.206:3000`.
3. Se probaron solicitudes `POST /auth/login`.
4. Se comprobaron respuestas CORS mediante solicitudes `OPTIONS` para los orígenes `https://localhost` y `null`.
5. Se verificó que `AndroidManifest.xml` incluyera el permiso `android.permission.INTERNET`.
6. Se revisó `network_security_config.xml` y la configuración de tráfico HTTP sin cifrar.
7. Se instrumentó `src/services/http.ts` para obtener más información sobre los errores de red y el runtime.
8. Se detectó que `index.html` no cargaba `cordova.js`.
9. Se añadió `<script src="cordova.js"></script>` antes del módulo principal de Vue.
10. Se generó un nuevo APK. Cordova comenzó a reconocer correctamente la plataforma Android:

```json
{
  "origin": "https://localhost",
  "protocol": "https:",
  "platform": "android",
  "online": true
}
```

11. A pesar de esa corrección, el error de conexión persistía.
12. Se descubrió que el APK utilizaba un hostname antiguo de Cloudflare Quick Tunnel que ya no resolvía correctamente.
13. Se inició un nuevo Quick Tunnel y se actualizó el hostname en `src/services/http.ts`.
14. Se reconstruyó el frontend, se realizó el commit y el push.
15. GitHub Actions completó correctamente la generación del APK.
16. Se instaló el nuevo APK en BlueStacks y se confirmó que el login funcionaba.

## 4. Pruebas realizadas y resultados

| Prueba | Resultado |
|---|---|
| `GET http://localhost:3000` | `Hello World!` |
| `GET http://192.168.18.206:3000` | `Hello World!` |
| `POST /auth/login` desde web | 200 con `accessToken` y `user` |
| `OPTIONS` con `Origin: https://localhost` | Respuesta CORS válida |
| `OPTIONS` con `Origin: null` | Respuesta CORS válida |
| Permiso `android.permission.INTERNET` | Presente |
| Chrome dentro de BlueStacks → URL del túnel | `Hello World!` |
| `Select-String` del bundle por `trycloudflare` | `True` (URL presente) |
| `Resolve-DnsName` del hostname antiguo | No resolvía |
| `curl.exe -i` al nuevo hostname | `HTTP/1.1 200 OK`, `Hello World!` |

## 5. Causa raíz identificada

**Causa confirmada:** el APK tenía embebido un hostname de Cloudflare Quick Tunnel que ya no resolvía en DNS porque el túnel anterior había dejado de estar disponible.

Un Quick Tunnel de Cloudflare (`trycloudflare.com`) es temporal:

- Genera un subdominio aleatorio.
- No garantiza disponibilidad permanente.
- Al reiniciar o detener el proceso de `cloudflared`, puede cambiar el hostname.
- Un APK ya compilado conserva la URL incorporada durante el proceso de build.

Por lo tanto, aunque se iniciara un túnel nuevo, el APK anterior continuaba intentando conectarse al hostname antiguo.

Cuando ese hostname dejó de resolver, el `fetch` desde el WebView fallaba con:

```text
TypeError: Failed to fetch
```

### 5.1. Problemas adicionales encontrados

Durante el diagnóstico también se identificaron otros aspectos que debían corregirse:

- **CORS:** se comprobó que el backend respondía correctamente a las solicitudes `OPTIONS` desde los orígenes probados. No fue la causa raíz.
- **Permiso INTERNET:** estaba presente en el manifest.
- **Cleartext:** se revisó y configuró como medida defensiva, aunque la conexión final utilizaba HTTPS.
- **CSP:** se añadió una configuración permisiva como medida defensiva, pero no fue la causa raíz.
- **cordova.js:** sí existía un problema real. Al no cargarlo, el runtime reportaba `platform=unknown`. Se corrigió, pero el error de conexión persistió hasta actualizar el hostname del túnel.

## 6. Solución implementada

Se inició un nuevo Cloudflare Quick Tunnel utilizando el siguiente comando:

```powershell
& "C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:3000
```

El nuevo hostname generado fue:

```text
https://pressed-monitors-petite-employed.trycloudflare.com
```

Se verificó que resolviera correctamente mediante DNS:

```powershell
Resolve-DnsName pressed-monitors-petite-employed.trycloudflare.com
```

También se comprobó la respuesta HTTP:

```powershell
curl.exe -i https://pressed-monitors-petite-employed.trycloudflare.com/
```

Resultado:

```text
HTTP/1.1 200 OK
Hello World!
```

Después se actualizó la URL del backend en `src/services/http.ts`, se ejecutó el build, se realizó el commit y se envió el cambio a GitHub.

Finalmente, GitHub Actions generó un nuevo APK, que fue descargado e instalado en BlueStacks.

## 7. Fragmentos de código relevantes

### 7.1. Configuración anterior de `src/services/http.ts`

```typescript
const isCordova = typeof window !== 'undefined' && 'cordova' in window;

const API_URL = isCordova
  ? 'https://supply-manual-prostores-reservoir.trycloudflare.com'
  : (import.meta.env.VITE_API_URL ?? 'http://localhost:3000');
```

### 7.2. Configuración después de la corrección

```typescript
const isCordova = typeof window !== 'undefined' && 'cordova' in window;

const API_URL = isCordova
  ? 'https://pressed-monitors-petite-employed.trycloudflare.com'
  : (import.meta.env.VITE_API_URL ?? 'http://localhost:3000');
```

**Importante:** esta solución permitió validar la conexión, pero la URL sigue siendo temporal. La configuración definitiva debería utilizar una variable de entorno como `VITE_API_URL`, tanto para web como para Cordova.

### 7.3. Corrección en `index.html`

Se añadió la carga de Cordova antes del módulo principal:

```html
<script src="cordova.js"></script>
<script type="module" src="/src/main.ts"></script>
```

Esto permitió que Cordova reconociera correctamente el runtime Android.

## 8. Comandos PowerShell utilizados

### Verificar la IP local

```powershell
ipconfig
```

### Verificar el backend mediante la red local

```powershell
Invoke-WebRequest -Uri "http://192.168.18.206:3000" -UseBasicParsing
```

### Verificar el hostname anterior

```powershell
Invoke-WebRequest -Uri "https://supply-manual-prostores-reservoir.trycloudflare.com" -UseBasicParsing
```

### Iniciar un nuevo Quick Tunnel

```powershell
& "C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:3000
```

### Verificar DNS del nuevo hostname

```powershell
Resolve-DnsName pressed-monitors-petite-employed.trycloudflare.com
```

### Verificar respuesta HTTP

```powershell
curl.exe -i https://pressed-monitors-petite-employed.trycloudflare.com/
```

### Buscar el hostname dentro del bundle generado

```powershell
Select-String -Path "cordova\www\assets\index-*.js" -Pattern "trycloudflare" -Quiet
```

### Compilar el frontend

```powershell
npm run build
```

### Registrar y enviar los cambios

```powershell
git add src/services/http.ts cordova/www
git commit -m "fix: update Cordova API tunnel endpoint"
git push
```

## 9. Modificaciones realizadas en Cordova

Durante el proceso de diagnóstico y corrección se realizaron los siguientes ajustes:

- Se añadió `<script src="cordova.js"></script>` en `index.html` para que el WebView reconociera la plataforma Android.
- Se mantuvo `base: './'` en `vite.config.ts`.
- Se mantuvo `build.outDir: 'cordova/www'`.
- Se configuró `network_security_config.xml` con `cleartextTrafficPermitted="true"` como medida defensiva.
- Se añadió `<access origin="*" />` en `cordova/config.xml` y en la configuración embebida del workflow para permitir solicitudes a orígenes externos.
- El router utiliza `createWebHashHistory()` cuando detecta `window.cordova`.
- `main.ts` espera el evento `deviceready` antes de montar la aplicación cuando se ejecuta dentro de Cordova.

## 10. Proceso de compilación mediante Vite

El comando utilizado fue:

```powershell
npm run build
```

El proceso ejecuta:

1. `vue-tsc --noEmit` para validar los tipos de TypeScript.
2. Vite para generar los archivos de producción.
3. Generación del bundle dentro de `cordova/www`.

Configuración relevante:

- Directorio de salida: `cordova/www`.
- Base de recursos: `./`.
- `emptyOutDir: true`.

El `index.html` generado referencia los recursos mediante rutas relativas, por ejemplo `./assets/...`.

Se observó un warning de Vite relacionado con `cordova.js` al no ser un script de tipo módulo. Este warning no impidió completar el build. Cordova incorpora el archivo correspondiente durante la preparación de la plataforma Android.

## 11. Flujo Git y GitHub Actions

La corrección del hostname se registró con el siguiente commit:

```text
478f52d — fix: update Cordova API tunnel endpoint
```

Posteriormente se realizó el push a `main`.

El workflow **Android Debug Build** finalizó correctamente:

| Job | Resultado |
|---|---|
| `build-web` | Success |
| `build-android` | Success |

El proceso de Android utilizó JDK 17, Node 22 y Cordova para preparar y compilar la aplicación.

Se generó el artifact:

```text
sieprep-android-debug
```

Se descargó el artifact, se extrajo `app-debug.apk` y se instaló en BlueStacks.

## 12. Validación final en BlueStacks

Se desinstaló la versión anterior y se instaló el nuevo APK.

Se realizó una prueba de inicio de sesión utilizando la cuenta de prueba:

```text
Usuario: prueba@sieprep.com
Contraseña: Password123
```

**Resultado: inicio de sesión exitoso.**

Se confirmó que la aplicación podía comunicarse correctamente con el backend.

Flujo validado:

```text
Vue 3
  ↓
Cordova
  ↓
Android WebView
  ↓
Cloudflare Quick Tunnel
  ↓
NestJS
  ↓
PostgreSQL
```

El usuario confirmó que la aplicación ya funcionaba correctamente en BlueStacks.

## 13. Errores descartados y lecciones aprendidas

### Errores descartados como causa raíz

- CORS del backend: las solicitudes `OPTIONS` respondían correctamente para los orígenes probados.
- Falta del permiso `INTERNET`: el permiso estaba presente.
- Bloqueo por cleartext: la URL final utilizaba HTTPS.
- CSP: se revisó y ajustó, pero no era la causa raíz.
- URL ausente del bundle: se comprobó que el hostname estaba presente en los archivos generados.

### Lecciones aprendidas

1. Un Quick Tunnel no es una URL permanente. Puede cambiar al reiniciar `cloudflared`.
2. Un APK ya compilado conserva el hostname utilizado durante el build.
3. No basta con comprobar que existe un túnel activo: hay que comprobar que el hostname exacto incorporado en el APK resuelve y responde.
4. `Resolve-DnsName` y `curl.exe` permiten verificar DNS y conectividad antes de generar un nuevo APK.
5. Instrumentar `src/services/http.ts` ayuda a diferenciar errores de red y problemas de configuración.
6. `cordova.js` debe cargarse para que el runtime reconozca correctamente la plataforma Android.
7. Una CSP permisiva y `<access origin="*" />` no sustituyen una URL estable ni una configuración de seguridad adecuada para producción.

## 14. Recomendaciones para evitar que vuelva a ocurrir

- No utilizar Quick Tunnel para APK que se vayan a distribuir o conservar durante periodos prolongados.
- Utilizar un Cloudflare Named Tunnel con un dominio propio y estable.
- Centralizar la URL del backend en `VITE_API_URL`.
- Configurar la variable desde GitHub Actions Secrets o Variables.
- Evitar mantener hostnames temporales hardcodeados en `src/services/http.ts`.
- Validar la URL del backend antes de ejecutar el build de Android.
- Añadir una comprobación HTTP en el workflow para detectar endpoints no disponibles.
- Documentar que los Quick Tunnel se utilizan únicamente para pruebas temporales.

## 15. Recomendaciones para migrar a Cloudflare Named Tunnel

Para disponer de una URL estable se recomienda configurar un Cloudflare Named Tunnel.

Requisitos:

- Tener un dominio propio gestionado por Cloudflare.
- Tener `cloudflared` instalado.
- Autenticar la instalación con la cuenta de Cloudflare.

### 15.1. Autenticación

```powershell
cloudflared tunnel login
```

### 15.2. Crear un túnel con nombre

```powershell
cloudflared tunnel create sieprep-api
```

### 15.3. Configurar DNS

Ejemplo utilizando un subdominio propio:

```powershell
cloudflared tunnel route dns sieprep-api api.sieprep.com
```

### 15.4. Configurar el túnel

Crear un archivo `config.yml` con el identificador del túnel, la ruta al archivo de credenciales y una regla de ingreso hacia:

```text
http://localhost:3000
```

### 15.5. Ejecutar el túnel

```powershell
cloudflared tunnel run sieprep-api
```

### 15.6. Configurar el frontend

Utilizar la URL estable:

```text
https://api.sieprep.com
```

Esta URL debería configurarse mediante `VITE_API_URL` durante el build, tanto en desarrollo como en GitHub Actions.

**Nota de arquitectura:** un Named Tunnel mejora la estabilidad del hostname, pero si el backend continúa ejecutándose en una PC local, seguirá dependiendo de que esa PC esté encendida, tenga conexión a Internet y mantenga activo el servicio. Para producción real se recomienda desplegar NestJS en un servidor o servicio cloud con dominio y TLS configurados.

---

## Estado final

<ins>Incidente resuelto y validado en BlueStacks.</ins>

La causa raíz fue el uso de un hostname temporal de Cloudflare Quick Tunnel que dejó de resolver. La solución aplicada consistió en generar un nuevo túnel, actualizar el endpoint incorporado en el frontend, reconstruir el APK y validar nuevamente el inicio de sesión.

El APK funcionó correctamente después de instalar la nueva compilación.

**Pendiente de mejora:** migrar a un endpoint estable mediante Cloudflare Named Tunnel o desplegar el backend en infraestructura de producción, y centralizar la URL mediante `VITE_API_URL`.