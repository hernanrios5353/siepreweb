import { onUnmounted, ref, watch } from 'vue';
export function useModal(options = {}) {
    const { closeOnEscape = true, lockScroll = true } = options;
    const isOpen = ref(false);
    let previouslyFocused = null;
    function onKeydown(event) {
        if (event.key === 'Escape' && closeOnEscape) {
            event.stopPropagation();
            close();
        }
    }
    function applyOpenSideEffects() {
        if (typeof document === 'undefined')
            return;
        if (closeOnEscape) {
            document.addEventListener('keydown', onKeydown);
        }
        if (lockScroll) {
            previouslyFocused = document.activeElement;
            document.body.style.overflow = 'hidden';
        }
    }
    function removeOpenSideEffects() {
        if (typeof document === 'undefined')
            return;
        document.removeEventListener('keydown', onKeydown);
        if (lockScroll) {
            document.body.style.overflow = '';
            if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
                previouslyFocused.focus();
            }
            previouslyFocused = null;
        }
    }
    function open() {
        isOpen.value = true;
    }
    function close() {
        isOpen.value = false;
    }
    function toggle() {
        isOpen.value = !isOpen.value;
    }
    watch(isOpen, (value) => {
        if (value)
            applyOpenSideEffects();
        else
            removeOpenSideEffects();
    });
    onUnmounted(() => {
        removeOpenSideEffects();
    });
    return { isOpen, open, close, toggle };
}
