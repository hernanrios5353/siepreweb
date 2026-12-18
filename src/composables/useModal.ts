import { onUnmounted, ref, watch } from 'vue';

export interface UseModalOptions {
  closeOnEscape?: boolean;
  lockScroll?: boolean;
}

export function useModal(options: UseModalOptions = {}) {
  const { closeOnEscape = true, lockScroll = true } = options;

  const isOpen = ref(false);
  let previouslyFocused: HTMLElement | null = null;

  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && closeOnEscape) {
      event.stopPropagation();
      close();
    }
  }

  function applyOpenSideEffects(): void {
    if (typeof document === 'undefined') return;

    if (closeOnEscape) {
      document.addEventListener('keydown', onKeydown);
    }

    if (lockScroll) {
      previouslyFocused = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
    }
  }

  function removeOpenSideEffects(): void {
    if (typeof document === 'undefined') return;

    document.removeEventListener('keydown', onKeydown);

    if (lockScroll) {
      document.body.style.overflow = '';
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
      previouslyFocused = null;
    }
  }

  function open(): void {
    isOpen.value = true;
  }

  function close(): void {
    isOpen.value = false;
  }

  function toggle(): void {
    isOpen.value = !isOpen.value;
  }

  watch(isOpen, (value) => {
    if (value) applyOpenSideEffects();
    else removeOpenSideEffects();
  });

  onUnmounted(() => {
    removeOpenSideEffects();
  });

  return { isOpen, open, close, toggle };
}