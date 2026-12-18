import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useAuthStore } from './auth.store';
import { setUnauthorizedHandler } from '@/services/http';
const mockUser = {
    id: 'u1',
    name: 'Test User',
    email: 'test@example.com',
    role: 'USER',
    isActive: true,
    createdAt: '2026-01-01T00:00:00.000Z',
};
const loginResponse = {
    message: 'ok',
    user: mockUser,
    accessToken: 'jwt-token',
    tokenType: 'Bearer',
    expiresIn: 900,
};
describe('auth store', () => {
    beforeEach(() => {
        localStorage.clear();
        setActivePinia(createPinia());
        setUnauthorizedHandler(null);
    });
    afterEach(() => {
        vi.unstubAllGlobals();
    });
    it('login guarda token y usuario, y marca isAuthenticated', async () => {
        const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(loginResponse), { status: 200 }));
        vi.stubGlobal('fetch', fetchMock);
        const auth = useAuthStore();
        await auth.login({ email: 'test@example.com', password: 'Password123' });
        expect(auth.isAuthenticated).toBe(true);
        expect(auth.user?.email).toBe('test@example.com');
        expect(localStorage.getItem('accessToken')).toBe('jwt-token');
    });
    it('logout limpia token, usuario y localStorage', async () => {
        const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(loginResponse), { status: 200 }));
        vi.stubGlobal('fetch', fetchMock);
        const auth = useAuthStore();
        await auth.login({ email: 'test@example.com', password: 'Password123' });
        auth.logout();
        expect(auth.isAuthenticated).toBe(false);
        expect(auth.user).toBeNull();
        expect(localStorage.getItem('accessToken')).toBeNull();
        expect(localStorage.getItem('authUser')).toBeNull();
    });
});
