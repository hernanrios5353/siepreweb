<script setup lang="ts">
type Variant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

withDefaults(
  defineProps<{
    variant?: Variant;
  }>(),
  { variant: 'neutral' },
);
</script>

<template>
  <span class="ui-badge" :class="`ui-badge--${variant}`">
    <slot />
  </span>
</template>

<style scoped>
.ui-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.15rem 0.55rem;
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 600;
  line-height: 1.4;
}

.ui-badge--success { background: var(--color-success-soft); color: #166534; }
.ui-badge--warning { background: var(--color-warning-soft); color: #92400e; }
.ui-badge--danger { background: var(--color-danger-soft); color: #991b1b; }
.ui-badge--info { background: var(--color-info-soft); color: #075985; }
.ui-badge--neutral { background: #f1f5f9; color: #334155; }
</style>