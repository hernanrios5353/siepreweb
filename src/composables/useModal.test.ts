import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { defineComponent, nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import { useModal } from './useModal';

const Host = defineComponent({
  setup() {
    const modal = useModal();
    return { modal };
  },
  template: '<div>{{ modal.isOpen }}</div>',
});

describe('useModal', () => {
  beforeEach(() => {
    document.body.style.overflow = '';
  });

  afterEach(() => {
    document.body.style.overflow = '';
  });

  it('abre y cierra el modal', async () => {
    const wrapper = mount(Host);
    const modal = (wrapper.vm as unknown as { modal: ReturnType<typeof useModal> }).modal;

    expect(modal.isOpen.value).toBe(false);
    modal.open();
    await nextTick();
    expect(modal.isOpen.value).toBe(true);
    modal.close();
    await nextTick();
    expect(modal.isOpen.value).toBe(false);
  });

  it('toggle alterna el estado', async () => {
    const wrapper = mount(Host);
    const modal = (wrapper.vm as unknown as { modal: ReturnType<typeof useModal> }).modal;

    modal.toggle();
    await nextTick();
    expect(modal.isOpen.value).toBe(true);
    modal.toggle();
    await nextTick();
    expect(modal.isOpen.value).toBe(false);
  });

  it('cierra con Escape cuando está abierto', async () => {
    const wrapper = mount(Host);
    const modal = (wrapper.vm as unknown as { modal: ReturnType<typeof useModal> }).modal;

    modal.open();
    await nextTick();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await nextTick();
    expect(modal.isOpen.value).toBe(false);
  });

  it('bloquea el scroll del body al abrir y lo libera al cerrar', async () => {
    const wrapper = mount(Host);
    const modal = (wrapper.vm as unknown as { modal: ReturnType<typeof useModal> }).modal;

    modal.open();
    await nextTick();
    expect(document.body.style.overflow).toBe('hidden');

    modal.close();
    await nextTick();
    expect(document.body.style.overflow).toBe('');
  });
});