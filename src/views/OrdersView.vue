<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useOrdersStore } from '@/stores/orders.store';
import { HttpError } from '@/services/http';
import { formatCurrency } from '@/utils/formatters';
import type { CreateOrderDto, Order, OrderStatus } from '@/types/order';
import UiButton from '@/components/ui/UiButton.vue';
import UiInput from '@/components/ui/UiInput.vue';
import UiSelect from '@/components/ui/UiSelect.vue';
import UiCard from '@/components/ui/UiCard.vue';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiAlert from '@/components/ui/UiAlert.vue';
import UiSpinner from '@/components/ui/UiSpinner.vue';
import UiEmptyState from '@/components/ui/UiEmptyState.vue';
import UiPagination from '@/components/ui/UiPagination.vue';
import UiModal from '@/components/ui/UiModal.vue';
import UiConfirmDialog from '@/components/ui/UiConfirmDialog.vue';

const store = useOrdersStore();

onMounted(() => {
  void store.fetchAll();
});

const STATUSES: OrderStatus[] = ['Pendiente', 'Procesando', 'Enviado', 'Entregado'];

const statusOptions = STATUSES.map((s) => ({ value: s, label: s }));
const filterStatusOptions = [
  { value: '', label: 'Todos los estados' },
  ...statusOptions,
];

const statusVariant: Record<OrderStatus, 'warning' | 'info' | 'neutral' | 'success'> = {
  Pendiente: 'warning',
  Procesando: 'info',
  Enviado: 'neutral',
  Entregado: 'success',
};

// ---- Filtros ----
const search = ref('');
const statusFilter = ref('');

const filtered = computed(() => {
  const term = search.value.trim().toLowerCase();
  return store.items.filter((o) => {
    const matchesTerm =
      !term ||
      o.code.toLowerCase().includes(term) ||
      o.customer.toLowerCase().includes(term);
    const matchesStatus = !statusFilter.value || o.status === statusFilter.value;
    return matchesTerm && matchesStatus;
  });
});

function clearFilters(): void {
  search.value = '';
  statusFilter.value = '';
}

// ---- Paginación ----
const page = ref(1);
const pageSize = 10;
const totalPages = computed(() =>
  Math.max(1, Math.ceil(filtered.value.length / pageSize)),
);
const paged = computed(() => {
  const start = (page.value - 1) * pageSize;
  return filtered.value.slice(start, start + pageSize);
});

function onPageChange(next: number): void {
  page.value = next;
}

// ---- Formulario crear en modal ----
interface FormState {
  customerName: string;
  total: number;
}

const emptyForm = (): FormState => ({ customerName: '', total: 0 });

const showForm = ref(false);
const form = reactive<FormState>(emptyForm());
const fieldErrors = reactive<Record<keyof FormState, string>>({
  customerName: '',
  total: '',
});
const formError = ref<string | null>(null);
const saving = ref(false);

function resetErrors(): void {
  fieldErrors.customerName = '';
  fieldErrors.total = '';
  formError.value = null;
}

function openCreate(): void {
  Object.assign(form, emptyForm());
  resetErrors();
  showForm.value = true;
}

function closeForm(): void {
  showForm.value = false;
  resetErrors();
}

function validate(): boolean {
  resetErrors();
  let ok = true;

  if (form.customerName.trim().length < 2) {
    fieldErrors.customerName = 'Mínimo 2 caracteres.';
    ok = false;
  }

  const total = Number(form.total);
  if (Number.isNaN(total) || total <= 0) {
    fieldErrors.total = 'Mayor que 0.';
    ok = false;
  } else if (Math.round(total * 100) !== total * 100) {
    fieldErrors.total = 'Máximo 2 decimales.';
    ok = false;
  }

  return ok;
}

async function onSubmit(): Promise<void> {
  if (!validate()) return;
  saving.value = true;
  formError.value = null;

  const dto: CreateOrderDto = {
    customerName: form.customerName.trim(),
    total: Number(form.total),
  };

  try {
    await store.create(dto);
    closeForm();
  } catch (error) {
    if (error instanceof HttpError) {
      formError.value =
        error.status === 0
          ? 'No se pudo conectar con el servidor.'
          : error.message;
    } else {
      formError.value = 'Ocurrió un error inesperado.';
    }
  } finally {
    saving.value = false;
  }
}

// ---- Cambiar estado inline ----
const statusUpdating = ref<string | null>(null);

async function onChangeStatus(order: Order, event: Event): Promise<void> {
  const target = event.target as HTMLSelectElement;
  const newStatus = target.value as OrderStatus;
  if (newStatus === order.status) return;

  statusUpdating.value = order.code;
  store.error = null;
  try {
    await store.changeStatus(order.code, newStatus);
  } catch (error) {
    target.value = order.status;
    if (error instanceof HttpError) {
      store.error = error.message;
    } else {
      store.error = 'No se pudo actualizar el estado.';
    }
  } finally {
    statusUpdating.value = null;
  }
}

// ---- Eliminar con confirmación ----
const confirmOpen = ref(false);
const orderToDelete = ref<Order | null>(null);
const deleting = ref(false);

function askDelete(order: Order): void {
  orderToDelete.value = order;
  confirmOpen.value = true;
}

function cancelDelete(): void {
  confirmOpen.value = false;
  orderToDelete.value = null;
}

async function confirmDelete(): Promise<void> {
  const target = orderToDelete.value;
  if (!target) return;

  deleting.value = true;
  store.error = null;
  try {
    await store.remove(target.code);
    confirmOpen.value = false;
    orderToDelete.value = null;
  } catch (error) {
    if (error instanceof HttpError) {
      store.error = error.message;
    } else {
      store.error = 'No se pudo eliminar el pedido.';
    }
  } finally {
    deleting.value = false;
  }
}
</script>

<template>
  <section class="page">
    <header class="page__head">
      <div>
        <h1 class="page__title">Pedidos</h1>
        <p class="page__subtitle">Seguimiento de pedidos y su estado</p>
      </div>
      <UiButton @click="openCreate">Nuevo pedido</UiButton>
    </header>

    <div class="toolbar">
      <div class="toolbar__search">
        <UiInput
          v-model="search"
          type="search"
          placeholder="Buscar por código o cliente"
          aria-label="Buscar pedidos"
        />
      </div>
      <div class="toolbar__select">
        <UiSelect
          v-model="statusFilter"
          :options="filterStatusOptions"
          aria-label="Filtrar por estado"
        />
      </div>
    </div>

    <UiAlert v-if="store.error" variant="error">
      {{ store.error }}
      <UiButton variant="ghost" size="sm" @click="store.fetchAll()">Reintentar</UiButton>
    </UiAlert>

    <!-- Tabla -->
    <UiCard>
      <div v-if="store.loading" class="center">
        <UiSpinner /> <span class="muted">Cargando pedidos...</span>
      </div>

      <UiEmptyState
        v-else-if="store.items.length === 0"
        title="Aún no hay pedidos"
        description="Registra el primer pedido para verlo aquí."
      >
        <template #action>
          <UiButton @click="openCreate">Nuevo pedido</UiButton>
        </template>
      </UiEmptyState>

      <UiEmptyState
        v-else-if="filtered.length === 0"
        title="Sin coincidencias"
        description="Ningún pedido coincide con el filtro actual."
      >
        <template #action>
          <UiButton variant="secondary" @click="clearFilters">Limpiar filtros</UiButton>
        </template>
      </UiEmptyState>

      <div v-else class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th class="num">Total</th>
              <th>Estado</th>
              <th class="actions-col">Cambiar estado / Eliminar</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="o in paged" :key="o.code">
              <td><code>{{ o.code }}</code></td>
              <td class="strong">{{ o.customer }}</td>
              <td>{{ o.date }}</td>
              <td class="num">{{ formatCurrency(o.total) }}</td>
              <td>
                <UiBadge :variant="statusVariant[o.status]">{{ o.status }}</UiBadge>
              </td>
              <td class="actions-col">
                <select
                  class="inline-select"
                  :value="o.status"
                  :disabled="statusUpdating === o.code"
                  aria-label="Cambiar estado"
                  @change="onChangeStatus(o, $event)"
                >
                  <option v-for="s in STATUSES" :key="s" :value="s">{{ s }}</option>
                </select>
                <UiButton variant="ghost" size="sm" @click="askDelete(o)">Eliminar</UiButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template v-if="filtered.length > pageSize" #footer>
        <UiPagination :page="page" :total-pages="totalPages" @change="onPageChange" />
      </template>
    </UiCard>

    <!-- Modal crear pedido -->
    <UiModal v-model:open="showForm" title="Nuevo pedido" @close="closeForm">
      <form id="order-form" class="form-grid" novalidate @submit.prevent="onSubmit">
        <UiInput
          v-model="form.customerName"
          label="Cliente"
          id="o-customer"
          :error="fieldErrors.customerName"
          :disabled="saving"
        />
        <UiInput
          v-model="form.total"
          label="Total (S/)"
          id="o-total"
          type="number"
          :min="0"
          step="0.01"
          :error="fieldErrors.total"
          :disabled="saving"
        />

        <div class="form-grid__full">
          <UiAlert v-if="formError" variant="error">{{ formError }}</UiAlert>
        </div>
      </form>

      <template #footer>
        <UiButton variant="secondary" :disabled="saving" @click="closeForm">
          Cancelar
        </UiButton>
        <UiButton type="submit" form="order-form" :loading="saving" :disabled="saving">
          Guardar
        </UiButton>
      </template>
    </UiModal>

    <!-- Confirmación eliminar -->
    <UiConfirmDialog
      v-model:open="confirmOpen"
      title="Eliminar pedido"
      :message="orderToDelete ? `¿Eliminar el pedido ${orderToDelete.code}? Esta acción no se puede deshacer.` : ''"
      confirm-label="Eliminar"
      variant="danger"
      :loading="deleting"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />
  </section>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.page__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.page__title {
  font-size: var(--text-2xl);
}

.page__subtitle {
  color: var(--color-muted);
  font-size: var(--text-sm);
  margin-top: 0.2rem;
}

.toolbar {
  display: grid;
  grid-template-columns: 1fr 220px;
  gap: var(--space-3);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--space-3);
}

.form-grid__full {
  grid-column: 1 / -1;
}

.center {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: var(--space-6);
  justify-content: center;
}

.table-wrap {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-sm);
}

.table th,
.table td {
  padding: 0.65rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
  white-space: nowrap;
}

.table thead th {
  background: #f8fafc;
  font-weight: 600;
  color: var(--color-muted);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.table tbody tr:hover {
  background: #f8fafc;
}

.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.strong {
  font-weight: 600;
}

.actions-col {
  display: flex;
  gap: 0.4rem;
  justify-content: flex-end;
  align-items: center;
}

.inline-select {
  padding: 0.35rem 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: var(--text-xs);
}

.inline-select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 720px) {
  .toolbar {
    grid-template-columns: 1fr;
  }
}
</style>