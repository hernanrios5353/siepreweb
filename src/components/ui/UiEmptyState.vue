<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    description?: string;
  }>(),
  { title: 'Sin resultados' },
);
</script>

<template>
  <div class="ui-empty">
    <h3 class="ui-empty__title">{{ title }}</h3>
    <p v-if="description" class="ui-empty__desc">{{ description }}</p>
    <div v-if="$slots.action" class="ui-empty__action">
      <slot name="action" />
    </div>
  </div>
</template>

<style scoped>
.ui-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: var(--space-8) var(--space-4);
  text-align: center;
  color: var(--color-muted);
}

.ui-empty__title {
  font-size: var(--text-base);
  color: var(--color-text);
}

.ui-empty__desc {
  font-size: var(--text-sm);
  max-width: 32ch;
}

.ui-empty__action {
  margin-top: var(--space-3);
}
</style>