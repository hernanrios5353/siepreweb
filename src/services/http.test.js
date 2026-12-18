import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpError, getStoredToken, request, setStoredToken, setUnauthorizedHandler, } from './http';
// Suite de pruebas unitarias para el cliente HTTP (http.ts)
describe('http client', () => {
    // Antes de cada test: limpia el almacenamiento local y resetea el manejador global de 401
    // para asegurar que cada prueba empiece en un estado limpio e independiente
    beforeEach(() => {
        localStorage.clear();
        setUnauthorizedHandler(null);
    });
    // Después de cada test: restaura las funciones globales mockeadas (como fetch) a su estado original
    afterEach(() => {
        vi.unstubAllGlobals();
    });
    // Verifica que guardar, leer y eliminar el token en localStorage funcione correctamente
    it('getStoredToken/setStoredToken persisten en localStorage', () => {
        expect(getStoredToken()).toBeNull(); // Inicialmente no debe haber token
        setStoredToken('abc');
        expect(getStoredToken()).toBe('abc'); // Debe devolver el token guardado
        setStoredToken(null);
        expect(getStoredToken()).toBeNull(); // Al pasar null, debe eliminarlo
    });
    // Verifica que en rutas protegidas (auth: true por defecto) se envíe la cabecera Authorization
    it('añade Authorization Bearer cuando hay token y auth=true', async () => {
        setStoredToken('tok123');
        // Simula una respuesta exitosa del servidor sin hacer peticiones reales a internet
        const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
        vi.stubGlobal('fetch', fetchMock);
        await request('/products');
        // Extrae las opciones (segundo argumento) con las que se llamó a fetch y valida el header
        const [, init] = fetchMock.mock.calls[0];
        expect(init.headers.Authorization).toBe('Bearer tok123');
    });
    // Verifica que en rutas públicas (auth: false) NO se envíe el token, aunque exista uno guardado
    it('no añade Authorization cuando auth=false', async () => {
        setStoredToken('tok123');
        const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({}), { status: 200 }));
        vi.stubGlobal('fetch', fetchMock);
        await request('/auth/login', { method: 'POST', body: {}, auth: false });
        const [, init] = fetchMock.mock.calls[0];
        expect(init.headers.Authorization).toBeUndefined();
    });
    // Verifica que ante un error HTTP (ej. 401 en login) se lance HttpError extrayendo el mensaje del JSON
    it('lanza HttpError con message del backend en !ok', async () => {
        const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: 'Credenciales inválidas' }), { status: 401 }));
        vi.stubGlobal('fetch', fetchMock);
        await expect(request('/auth/login', { method: 'POST', auth: false })).rejects.toMatchObject({
            status: 401,
            message: 'Credenciales inválidas',
        });
    });
    // Verifica que un 401 en una ruta privada (auth: true) dispare el callback global onUnauthorized
    it('invoca onUnauthorized en 401 con auth=true', async () => {
        const handler = vi.fn(); // Función espía para comprobar si fue ejecutada
        setUnauthorizedHandler(handler);
        setStoredToken('expired');
        const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ message: 'Token inválido o expirado' }), { status: 401 }));
        vi.stubGlobal('fetch', fetchMock);
        await expect(request('/products')).rejects.toBeInstanceOf(HttpError);
        expect(handler).toHaveBeenCalledTimes(1); // Confirma que se ejecutó exactamente una vez
    });
    // Verifica que si fetch falla por red caída o servidor apagado, se lance HttpError con status 0
    it('lanza HttpError status 0 cuando falla la red', async () => {
        // Simula un fallo de red rechazando la promesa de fetch
        const fetchMock = vi.fn().mockRejectedValue(new TypeError('network'));
        vi.stubGlobal('fetch', fetchMock);
        await expect(request('/products')).rejects.toMatchObject({ status: 0 });
    });
});
