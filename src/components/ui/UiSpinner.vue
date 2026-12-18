<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Cargando' });
</script>

<template>
  <span class="ui-spinner" role="status" :aria-label="label">
    <span class="ui-spinner__ring" aria-hidden="true"></span>
  </span>
</template>

<style scoped>
.ui-spinner {
  display: inline-grid;
  place-items: center;
}

.ui-spinner__ring {
  width: 1.25rem;
  height: 1.25rem;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: ui-spinner-rotate 0.7s linear infinite;
}

@keyframes ui-spinner-rotate {
  to { transform: rotate(360deg); }
}
</style>