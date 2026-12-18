import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
const pushMock = vi.fn();
vi.mock('vue-router', () => ({
    useRouter: () => ({
        push: pushMock,
        currentRoute: { value: { name: 'login' } },
    }),
}));
import LoginView from './LoginView.vue';
describe('LoginView', () => {
    beforeEach(() => {
        localStorage.clear();
        setActivePinia(createPinia());
        pushMock.mockReset();
        vi.unstubAllGlobals();
    });
    function mountView() {
        return mount(LoginView, {
            global: {
                plugins: [createPinia()],
            },
        });
    }
    it('muestra error local si el correo está vacío', async () => {
        const wrapper = mountView();
        await wrapper.find('form').trigger('submit.prevent');
        await flushPromises();
        expect(wrapper.text()).toContain('El correo es obligatorio.');
        expect(pushMock).not.toHaveBeenCalled();
    });
    it('muestra error local si la contraseña es corta', async () => {
        const wrapper = mountView();
        await wrapper.find('#email').setValue('user@example.com');
        await wrapper.find('#password').setValue('123');
        await wrapper.find('form').trigger('submit.prevent');
        await flushPromises();
        expect(wrapper.text()).toContain('La contraseña debe tener al menos 8 caracteres.');
        expect(pushMock).not.toHaveBeenCalled();
    });
    it('llama a auth.login y redirige al dashboard en éxito', async () => {
        const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({
            message: 'ok',
            user: {
                id: 'u1',
                name: 'Test',
                email: 'user@example.com',
                role: 'USER',
                isActive: true,
                createdAt: '2026-01-01',
            },
            accessToken: 'jwt',
            tokenType: 'Bearer',
            expiresIn: 900,
        }), { status: 200 }));
        vi.stubGlobal('fetch', fetchMock);
        const wrapper = mountView();
        await wrapper.find('#email').setValue('user@example.com');
        await wrapper.find('#password').setValue('Password123');
        await wrapper.find('form').trigger('submit.prevent');
        await flushPromises();
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(pushMock).toHaveBeenCalledWith({ name: 'dashboard' });
    });
});
