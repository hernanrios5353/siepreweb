<script setup lang="ts">
type Variant = 'error' | 'success' | 'info';

withDefaults(
  defineProps<{
    variant?: Variant;
    message?: string;
  }>(),
  { variant: 'error' },
);
</script>

<template>
  <div class="ui-alert" :class="`ui-alert--${variant}`" role="alert" aria-live="polite">
    <span class="ui-alert__icon" aria-hidden="true">!</span>
    <span class="ui-alert__text">
      <slot>{{ message }}</slot>
    </span>
  </div>
</template>

<style scoped>
.ui-alert {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 0.6rem 0.75rem;
  border-radius: var(--radius);
  border: 1px solid transparent;
  font-size: var(--text-sm);
}

.ui-alert--error {
  background: var(--color-danger-soft);
  color: var(--color-danger);
  border-color: #fecaca;
}

.ui-alert--success {
  background: var(--color-success-soft);
  color: #166534;
  border-color: #bbf7d0;
}

.ui-alert--info {
  background: var(--color-info-soft);
  color: #075985;
  border-color: #bae6fd;
}

.ui-alert__icon {
  flex-shrink: 0;
  width: 1.1rem;
  height: 1.1rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.75rem;
  font-weight: 700;
  background: currentColor;
  color: #fff;
  opacity: 0.85;
}
</style>