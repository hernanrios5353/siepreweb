<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md';

const props = withDefaults(
  defineProps<{
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
  }>(),
  {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    type: 'button',
  },
);

const emit = defineEmits<{ (e: 'click', event: MouseEvent): void }>();

function onClick(event: MouseEvent): void {
  if (props.disabled || props.loading) return;
  emit('click', event);
}
</script>

<template>
  <button
    :type="type"
    class="ui-btn"
    :class="[`ui-btn--${variant}`, `ui-btn--${size}`]"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    @click="onClick"
  >
    <span v-if="loading" class="ui-btn__spinner" aria-hidden="true"></span>
    <slot />
  </button>
</template>

<style scoped>
.ui-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border: 1px solid transparent;
  border-radius: var(--radius);
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition-fast), border-color var(--transition-fast),
    color var(--transition-fast), box-shadow var(--transition-fast);
  text-decoration: none;
}

.ui-btn--sm { padding: 0.4rem 0.7rem; font-size: var(--text-sm); }
.ui-btn--md { padding: 0.6rem 1rem; font-size: var(--text-sm); }

.ui-btn--primary {
  background: var(--color-primary);
  color: var(--color-primary-contrast);
}
.ui-btn--primary:hover:not(:disabled) { background: var(--color-primary-hover); }

.ui-btn--secondary {
  background: var(--color-surface);
  border-color: var(--color-border);
  color: var(--color-text);
}
.ui-btn--secondary:hover:not(:disabled) { background: #f8fafc; }

.ui-btn--ghost {
  background: transparent;
  color: var(--color-primary);
}
.ui-btn--ghost:hover:not(:disabled) { background: var(--color-primary-soft); }

.ui-btn--danger {
  background: var(--color-danger);
  color: #fff;
}
.ui-btn--danger:hover:not(:disabled) { background: #b91c1c; }

.ui-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ui-btn__spinner {
  width: 0.9em;
  height: 0.9em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: ui-spin 0.6s linear infinite;
}

@keyframes ui-spin {
  to { transform: rotate(360deg); }
}
</style>