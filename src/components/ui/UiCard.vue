<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    subtitle?: string;
  }>(),
  {},
);
</script>

<template>
  <article class="ui-card">
    <header v-if="title || subtitle || $slots.header" class="ui-card__header">
      <slot name="header">
        <h2 v-if="title" class="ui-card__title">{{ title }}</h2>
        <p v-if="subtitle" class="ui-card__subtitle">{{ subtitle }}</p>
      </slot>
    </header>
    <div class="ui-card__body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="ui-card__footer">
      <slot name="footer" />
    </footer>
  </article>
</template>

<style scoped>
.ui-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
}

.ui-card__header {
  padding: var(--space-4) var(--space-4) 0;
}

.ui-card__title {
  font-size: var(--text-lg);
}

.ui-card__subtitle {
  color: var(--color-muted);
  font-size: var(--text-sm);
  margin-top: 0.15rem;
}

.ui-card__body {
  padding: var(--space-4);
  flex: 1;
}

.ui-card__footer {
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--color-border);
}
</style>