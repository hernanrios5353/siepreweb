// URL base de la API obtenida de las variables de entorno de Vite (usa localhost:3000 por defecto)
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
// Error personalizado para representar fallos en peticiones HTTP o de red
export class HttpError extends Error {
    status; // Código de estado HTTP (ej. 400, 401, 404, 500) o 0 si falló la red
    body; // Cuerpo de la respuesta devuelto por el servidor (JSON, texto plano o null)
    constructor(status, message, body = null) {
        super(message);
        this.name = 'HttpError';
        this.status = status;
        this.body = body;
    }
}
// Almacena el manejador global configurado para sesiones expiradas
let onUnauthorized = null;
// Registra una función que se ejecutará automáticamente cuando una petición protegida devuelva 401
export function setUnauthorizedHandler(handler) {
    onUnauthorized = handler;
}
// Obtiene el token JWT almacenado en localStorage (devuelve null si no existe)
export function getStoredToken() {
    return localStorage.getItem('accessToken');
}
// Guarda el token JWT en localStorage, o lo elimina si se pasa null
export function setStoredToken(token) {
    if (token) {
        localStorage.setItem('accessToken', token);
    }
    else {
        localStorage.removeItem('accessToken');
    }
}
// Realiza una petición HTTP tipada contra la API, gestionando cabeceras, token y errores
export async function request(path, options = {}) {
    const { method = 'GET', body, auth = true } = options;
    // Cabeceras base solicitando respuesta en formato JSON
    const headers = {
        Accept: 'application/json',
    };
    // Si se envía un cuerpo, indica que el contenido es JSON
    if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
    }
    // Adjunta el token JWT si la ruta requiere autenticación y existe un token guardado
    if (auth) {
        const token = getStoredToken();
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
    }
    // Ejecuta la petición y captura errores de red (ej. sin internet o servidor caído)
    let response;
    try {
        response = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body !== undefined ? JSON.stringify(body) : undefined,
        });
    }
    catch {
        throw new HttpError(0, 'No se pudo conectar con el servidor', null);
    }
    // Lee la respuesta como texto para evitar errores si viene vacía (ej. 204 No Content) o en texto plano
    const text = await response.text();
    let parsed = null;
    if (text) {
        try {
            parsed = JSON.parse(text);
        }
        catch {
            parsed = text;
        }
    }
    // Si el token expiró o es inválido en una ruta protegida, dispara el manejador global
    if (response.status === 401 && auth) {
        onUnauthorized?.();
    }
    // Si el servidor respondió con un código de error (>= 400), extrae el mensaje y lanza HttpError
    if (!response.ok) {
        const message = typeof parsed === 'object' && parsed !== null && 'message' in parsed
            ? String(parsed.message)
            : `Error HTTP ${response.status}`;
        throw new HttpError(response.status, message, parsed);
    }
    return parsed;
}
