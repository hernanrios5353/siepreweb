<script setup lang="ts">
import UiModal from './UiModal.vue';
import UiButton from './UiButton.vue';

const props = withDefaults(
  defineProps<{
    open: boolean;
    title?: string;
    message?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'danger' | 'primary';
    loading?: boolean;
  }>(),
  {
    title: 'Confirmar acción',
    confirmLabel: 'Confirmar',
    cancelLabel: 'Cancelar',
    variant: 'primary',
    loading: false,
  },
);

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void;
  (e: 'confirm'): void;
  (e: 'cancel'): void;
}>();

function onCancel(): void {
  if (props.loading) return;
  emit('update:open', false);
  emit('cancel');
}

function onConfirm(): void {
  if (props.loading) return;
  emit('confirm');
}
</script>

<template>
  <UiModal
    :open="open"
    :title="title"
    size="sm"
    :close-on-backdrop="!loading"
    @update:open="(v) => emit('update:open', v)"
    @close="onCancel"
  >
    <p class="confirm-message">{{ message }}</p>

    <template #footer>
      <UiButton variant="secondary" :disabled="loading" @click="onCancel">
        {{ cancelLabel }}
      </UiButton>
      <UiButton :variant="variant" :loading="loading" @click="onConfirm">
        {{ confirmLabel }}
      </UiButton>
    </template>
  </UiModal>
</template>

<style scoped>
.confirm-message {
  color: var(--color-text);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
}
</style>