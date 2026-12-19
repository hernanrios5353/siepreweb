// URL base de la API obtenida de las variables de entorno de Vite (usa localhost:3000 por defecto)
const isCordova = typeof window !== 'undefined' && 'cordova' in window;

const API_URL = isCordova
  ? 'https://supply-manual-prostores-reservoir.trycloudflare.com'
  : (import.meta.env.VITE_API_URL ?? 'http://localhost:3000');

// Error personalizado para representar fallos en peticiones HTTP o de red
export class HttpError extends Error {
  status: number; // CÃƒÆ’Ã‚Â³digo de estado HTTP (ej. 400, 401, 404, 500) o 0 si fallÃƒÆ’Ã‚Â³ la red
  body: unknown;  // Cuerpo de la respuesta devuelto por el servidor (JSON, texto plano o null)

  constructor(status: number, message: string, body: unknown = null) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.body = body;
  }
}

// Tipo de funciÃƒÆ’Ã‚Â³n callback para manejar respuestas 401 (No autorizado)
type UnauthorizedHandler = () => void;

// Almacena el manejador global configurado para sesiones expiradas
let onUnauthorized: UnauthorizedHandler | null = null;

// Registra una funciÃƒÆ’Ã‚Â³n que se ejecutarÃƒÆ’Ã‚Â¡ automÃƒÆ’Ã‚Â¡ticamente cuando una peticiÃƒÆ’Ã‚Â³n protegida devuelva 401
export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  onUnauthorized = handler;
}

// Obtiene el token JWT almacenado en localStorage (devuelve null si no existe)
export function getStoredToken(): string | null {
  return localStorage.getItem('accessToken');
}

// Guarda el token JWT en localStorage, o lo elimina si se pasa null
export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem('accessToken', token);
  } else {
    localStorage.removeItem('accessToken');
  }
}

// Opciones de configuraciÃƒÆ’Ã‚Â³n aceptadas por la funciÃƒÆ’Ã‚Â³n request
interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'; // MÃƒÆ’Ã‚Â©todo HTTP (por defecto 'GET')
  body?: unknown; // Datos a enviar en el cuerpo de la peticiÃƒÆ’Ã‚Â³n (se convertirÃƒÆ’Ã‚Â¡n a JSON)
  auth?: boolean; // Si es true, adjunta el token Bearer en los headers (por defecto true)
}

// Realiza una peticiÃƒÆ’Ã‚Â³n HTTP tipada contra la API, gestionando cabeceras, token y errores
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, auth = true } = options;

  // Cabeceras base solicitando respuesta en formato JSON
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  // Si se envÃƒÆ’Ã‚Â­a un cuerpo, indica que el contenido es JSON
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  // Adjunta el token JWT si la ruta requiere autenticaciÃƒÆ’Ã‚Â³n y existe un token guardado
  if (auth) {
    const token = getStoredToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  // Ejecuta la peticiÃƒÆ’Ã‚Â³n y captura errores de red (ej. sin internet o servidor caÃƒÆ’Ã‚Â­do)
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    const errorMessage = error instanceof Error
      ? `${error.name}: ${error.message}`
      : String(error);

    const runtime = typeof window !== 'undefined'
      ? {
          origin: window.location.origin,
          protocol: window.location.protocol,
          platform: (window as Window & { cordova?: { platformId?: string } }).cordova?.platformId ?? 'unknown',
          online: navigator.onLine,
        }
      : null;

    const detail = `${errorMessage} | runtime=${JSON.stringify(runtime)}`;

    console.error('[HTTP NETWORK ERROR]', {
      url: `${API_URL}${path}`,
      isCordova,
      online: navigator.onLine,
      error,
    });

    throw new HttpError(
      0,
      'No se pudo conectar con el servidor',
      detail,
    );
  }

  // Lee la respuesta como texto para evitar errores si viene vacÃƒÆ’Ã‚Â­a (ej. 204 No Content) o en texto plano
  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
  }

  // Si el token expirÃƒÆ’Ã‚Â³ o es invÃƒÆ’Ã‚Â¡lido en una ruta protegida, dispara el manejador global
  if (response.status === 401 && auth) {
    onUnauthorized?.();
  }

  // Si el servidor respondiÃƒÆ’Ã‚Â³ con un cÃƒÆ’Ã‚Â³digo de error (>= 400), extrae el mensaje y lanza HttpError
  if (!response.ok) {
    const message =
      typeof parsed === 'object' && parsed !== null && 'message' in parsed
        ? String((parsed as { message: unknown }).message)
        : `Error HTTP ${response.status}`;
    throw new HttpError(response.status, message, parsed);
  }

  return parsed as T;
}