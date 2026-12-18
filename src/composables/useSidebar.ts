import { onMounted, onUnmounted, ref } from 'vue';

const STORAGE_KEY = 'sidebarCollapsed';
const BREAKPOINT = 1000;

function readStored(): boolean | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    return raw === 'true';
  } catch {
    return null;
  }
}

function writeStored(value: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // ignore storage errors
  }
}

export function useSidebar() {
  const collapsed = ref(false);

  function applyDefaultForWidth(): void {
    if (typeof window === 'undefined') return;
    const isNarrow = window.innerWidth < BREAKPOINT;
    collapsed.value = isNarrow;
  }

  function toggle(): void {
    collapsed.value = !collapsed.value;
    writeStored(collapsed.value);
  }

  function expand(): void {
    collapsed.value = false;
    writeStored(false);
  }

  function collapse(): void {
    collapsed.value = true;
    writeStored(true);
  }

  function onResize(): void {
    if (typeof window === 'undefined') return;
    const isNarrow = window.innerWidth < BREAKPOINT;
    const shouldCollapse = isNarrow;
    if (collapsed.value !== shouldCollapse) {
      collapsed.value = shouldCollapse;
    }
  }

  onMounted(() => {
    if (typeof window === 'undefined') return;

    const stored = readStored();
    if (stored !== null) {
      collapsed.value = stored;
    } else {
      applyDefaultForWidth();
    }

    window.addEventListener('resize', onResize);
  });

  onUnmounted(() => {
    if (typeof window === 'undefined') return;
    window.removeEventListener('resize', onResize);
  });

  return { collapsed, toggle, expand, collapse };
}