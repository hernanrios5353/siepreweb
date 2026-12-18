import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import UiConfirmDialog from './UiConfirmDialog.vue';
function mountDialog(props = {}) {
    return mount(UiConfirmDialog, {
        props: {
            open: true,
            title: 'Eliminar producto',
            message: '¿Seguro que deseas eliminar este producto?',
            confirmLabel: 'Eliminar',
            variant: 'danger',
            ...props,
        },
        global: {
            stubs: { teleport: true },
        },
    });
}
describe('UiConfirmDialog', () => {
    it('no renderiza contenido cuando open=false', () => {
        const wrapper = mountDialog({ open: false });
        expect(wrapper.text()).not.toContain('Eliminar producto');
    });
    it('renderiza título y mensaje cuando open=true', () => {
        const wrapper = mountDialog();
        expect(wrapper.text()).toContain('Eliminar producto');
        expect(wrapper.text()).toContain('¿Seguro que deseas eliminar este producto?');
    });
    it('emite confirm al hacer clic en el botón de confirmar', async () => {
        const wrapper = mountDialog();
        const buttons = wrapper.findAll('button');
        const confirmBtn = buttons.find((b) => b.text().includes('Eliminar'));
        expect(confirmBtn).toBeTruthy();
        await confirmBtn.trigger('click');
        expect(wrapper.emitted('confirm')).toHaveLength(1);
    });
    it('emite cancel al hacer clic en cancelar', async () => {
        const wrapper = mountDialog();
        const buttons = wrapper.findAll('button');
        const cancelBtn = buttons.find((b) => b.text().includes('Cancelar'));
        expect(cancelBtn).toBeTruthy();
        await cancelBtn.trigger('click');
        expect(wrapper.emitted('cancel')).toHaveLength(1);
    });
});
