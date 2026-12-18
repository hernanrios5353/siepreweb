import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick } from 'vue';
import { mount } from '@vue/test-utils';
import { useSidebar } from './useSidebar';

const Host = defineComponent({
  setup() {
    const sidebar = useSidebar();
    return { sidebar };
  },
  template: '<div />',
});

function setWidth(width: number): void {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    writable: true,
    value: width,
  });
  window.dispatchEvent(new Event('resize'));
}

describe('useSidebar', () => {
  beforeEach(() => {
    localStorage.clear();
    setWidth(1200);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('inicia expandido en pantallas >= 1000px sin preferencia guardada', () => {
    const wrapper = mount(Host);
    const sidebar = (wrapper.vm as unknown as { sidebar: ReturnType<typeof useSidebar> }).sidebar;
    expect(sidebar.collapsed.value).toBe(false);
  });

  it('inicia colapsado en pantallas < 1000px sin preferencia guardada', () => {
    setWidth(800);
    const wrapper = mount(Host);
    const sidebar = (wrapper.vm as unknown as { sidebar: ReturnType<typeof useSidebar> }).sidebar;
    expect(sidebar.collapsed.value).toBe(true);
  });

  it('toggle alterna y persiste en localStorage', async () => {
    const wrapper = mount(Host);
    const sidebar = (wrapper.vm as unknown as { sidebar: ReturnType<typeof useSidebar> }).sidebar;

    sidebar.toggle();
    await nextTick();
    expect(sidebar.collapsed.value).toBe(true);
    expect(localStorage.getItem('sidebarCollapsed')).toBe('true');

    sidebar.toggle();
    await nextTick();
    expect(sidebar.collapsed.value).toBe(false);
    expect(localStorage.getItem('sidebarCollapsed')).toBe('false');
  });

  it('respeta preferencia guardada al montar', () => {
    localStorage.setItem('sidebarCollapsed', 'true');
    setWidth(1400);
    const wrapper = mount(Host);
    const sidebar = (wrapper.vm as unknown as { sidebar: ReturnType<typeof useSidebar> }).sidebar;
    expect(sidebar.collapsed.value).toBe(true);
  });

  it('colapsa al reducir el ancho por debajo del breakpoint', async () => {
    const wrapper = mount(Host);
    const sidebar = (wrapper.vm as unknown as { sidebar: ReturnType<typeof useSidebar> }).sidebar;
    expect(sidebar.collapsed.value).toBe(false);

    setWidth(800);
    await nextTick();
    expect(sidebar.collapsed.value).toBe(true);
  });
});