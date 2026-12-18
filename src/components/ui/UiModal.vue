<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';

const props = withDefaults(
  defineProps<{
    open: boolean;
    title?: string;
    size?: 'sm' | 'md' | 'lg';
    closeOnBackdrop?: boolean;
  }>(),
  {
    size: 'md',
    closeOnBackdrop: true,
  },
);

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void;
  (e: 'close'): void;
}>();

const panelRef = ref<HTMLElement | null>(null);
const titleId = `ui-modal-title-${Math.random().toString(36).slice(2, 8)}`;

function requestClose(): void {
  emit('update:open', false);
  emit('close');
}

function onBackdropClick(): void {
  if (props.closeOnBackdrop) requestClose();
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    event.stopPropagation();
    requestClose();
    return;
  }

  if (event.key !== 'Tab') return;

  const panel = panelRef.value;
  if (!panel) return;

  const focusable = panel.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

watch(
  () => props.open,
  async (value) => {
    if (value) {
      await nextTick();
      panelRef.value?.focus();
    }
  },
);
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="ui-modal__backdrop"
      role="presentation"
      @click.self="onBackdropClick"
    >
      <div
        ref="panelRef"
        class="ui-modal__panel"
        :class="`ui-modal__panel--${size}`"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title ? titleId : undefined"
        tabindex="-1"
        @keydown="onKeydown"
      >
        <header v-if="title || $slots.header" class="ui-modal__head">
          <slot name="header">
            <h2 :id="titleId" class="ui-modal__title">{{ title }}</h2>
          </slot>
          <button
            type="button"
            class="ui-modal__close"
            aria-label="Cerrar"
            @click="requestClose"
          >
            ×
          </button>
        </header>

        <div class="ui-modal__body">
          <slot />
        </div>

        <footer v-if="$slots.footer" class="ui-modal__footer">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.ui-modal__backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(15, 23, 42, 0.5);
  display: grid;
  place-items: center;
  padding: var(--space-4);
  animation: ui-modal-fade var(--transition-fast);
}

.ui-modal__panel {
  width: 100%;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 2rem);
  overflow: hidden;
  outline: none;
  animation: ui-modal-pop var(--transition-normal);
}

.ui-modal__panel--sm { max-width: 380px; }
.ui-modal__panel--md { max-width: 560px; }
.ui-modal__panel--lg { max-width: 760px; }

.ui-modal__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--color-border);
}

.ui-modal__title {
  font-size: var(--text-lg);
}

.ui-modal__close {
  border: none;
  background: transparent;
  font-size: 1.5rem;
  line-height: 1;
  color: var(--color-muted);
  padding: 0.2rem 0.4rem;
  border-radius: var(--radius-sm);
}

.ui-modal__close:hover {
  background: #f1f5f9;
  color: var(--color-text);
}

.ui-modal__body {
  padding: var(--space-5);
  overflow: auto;
}

.ui-modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-5);
  border-top: 1px solid var(--color-border);
  background: #f8fafc;
}

@keyframes ui-modal-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes ui-modal-pop {
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
</style>