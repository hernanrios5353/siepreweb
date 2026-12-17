import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  HttpError,
  getStoredToken,
  request,
  setStoredToken,
  setUnauthorizedHandler,
} from './http';

describe('http client', () => {
  beforeEach(() => {
    localStorage.clear();
    setUnauthorizedHandler(null);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('getStoredToken/setStoredToken persisten en localStorage', () => {
    expect(getStoredToken()).toBeNull();
    setStoredToken('abc');
    expect(getStoredToken()).toBe('abc');
    setStoredToken(null);
    expect(getStoredToken()).toBeNull();
  });

  it('añade Authorization Bearer cuando hay token y auth=true', async () => {
    setStoredToken('tok123');
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await request('/products');

    const [, init] = fetchMock.mock.calls[0];
    expect(init.headers.Authorization).toBe('Bearer tok123');
  });

  it('no añade Authorization cuando auth=false', async () => {
    setStoredToken('tok123');
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({}), { status: 200 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await request('/auth/login', { method: 'POST', body: {}, auth: false });

    const [, init] = fetchMock.mock.calls[0];
    expect(init.headers.Authorization).toBeUndefined();
  });

  it('lanza HttpError con message del backend en !ok', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ message: 'Credenciales inválidas' }), { status: 401 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(request('/auth/login', { method: 'POST', auth: false })).rejects.toMatchObject({
      status: 401,
      message: 'Credenciales inválidas',
    });
  });

  it('invoca onUnauthorized en 401 con auth=true', async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);
    setStoredToken('expired');

    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ message: 'Token inválido o expirado' }), { status: 401 }),
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(request('/products')).rejects.toBeInstanceOf(HttpError);
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('lanza HttpError status 0 cuando falla la red', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('network'));
    vi.stubGlobal('fetch', fetchMock);

    await expect(request('/products')).rejects.toMatchObject({ status: 0 });
  });
});