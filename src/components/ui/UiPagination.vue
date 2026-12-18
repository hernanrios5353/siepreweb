<script setup lang="ts">
import { computed } from 'vue';
import UiButton from './UiButton.vue';

const props = defineProps<{
  page: number;
  totalPages: number;
}>();

const emit = defineEmits<{ (e: 'change', page: number): void }>();

const canPrev = computed(() => props.page > 1);
const canNext = computed(() => props.page < props.totalPages);

function go(next: number): void {
  const clamped = Math.min(Math.max(1, next), props.totalPages);
  if (clamped !== props.page) emit('change', clamped);
}
</script>

<template>
  <nav class="ui-pager" aria-label="Paginación">
    <UiButton variant="secondary" size="sm" :disabled="!canPrev" @click="go(page - 1)">
      Anterior
    </UiButton>
    <span class="ui-pager__info">Página {{ page }} de {{ totalPages }}</span>
    <UiButton variant="secondary" size="sm" :disabled="!canNext" @click="go(page + 1)">
      Siguiente
    </UiButton>
  </nav>
</template>

<style scoped>
.ui-pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-4);
  font-size: var(--text-sm);
}

.ui-pager__info {
  color: var(--color-muted);
}
</style>