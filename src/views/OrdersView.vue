<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useOrdersStore } from '@/stores/orders.store';
import { HttpError } from '@/services/http';
import { formatCurrency } from '@/utils/formatters';
import type { CreateOrderDto, Order, OrderStatus } from '@/types/order';

const store = useOrdersStore();

onMounted(() => {
  void store.fetchAll();
});

const STATUSES: OrderStatus[] = ['Pendiente', 'Procesando', 'Enviado', 'Entregado'];

// ---- Filtros ----
const search = ref('');
const statusFilter = ref<'' | OrderStatus>('');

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

// ---- Paginación ----
const page = ref(1);
const pageSize = 10;
const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)));
const paged = computed(() => {
  const start = (page.value - 1) * pageSize;
  return filtered.value.slice(start, start + pageSize);
});

function goToPage(next: number): void {
  page.value = Math.min(Math.max(1, next), totalPages.value);
}

// ---- Formulario crear ----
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

// ---- Cambiar estado ----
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
    // Revertir el select al estado original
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

// ---- Eliminar ----
async function onDelete(order: Order): Promise<void> {
  const confirmed = window.confirm(`¿Eliminar el pedido ${order.code}?`);
  if (!confirmed) return;
  try {
    await store.remove(order.code);
  } catch (error) {
    if (error instanceof HttpError) {
      store.error = error.message;
    } else {
      store.error = 'No se pudo eliminar el pedido.';
    }
  }
}

function statusClass(status: OrderStatus): string {
  return 'badge badge-' + status.toLowerCase();
}
</script>

<template>
  <section>
    <header class="head">
      <h1>Pedidos</h1>
      <button class="primary" type="button" @click="openCreate">
        Nuevo pedido
      </button>
    </header>

    <div class="filters">
      <input
        v-model="search"
        type="search"
        placeholder="Buscar por código o cliente"
        aria-label="Buscar pedidos"
      />
      <select v-model="statusFilter" aria-label="Filtrar por estado">
        <option value="">Todos los estados</option>
        <option v-for="s in STATUSES" :key="s" :value="s">{{ s }}</option>
      </select>
    </div>

    <p v-if="store.error" class="error" role="alert" aria-live="polite">
      {{ store.error }}
      <button type="button" class="link" @click="store.fetchAll()">Reintentar</button>
    </p>

    <!-- Formulario crear -->
    <form v-if="showForm" class="form-card" novalidate @submit.prevent="onSubmit">
      <h2>Nuevo pedido</h2>
      <div class="grid">
        <div class="field">
          <label for="o-customer">Cliente</label>
          <input id="o-customer" v-model="form.customerName" type="text" :disabled="saving" />
          <small v-if="fieldErrors.customerName" class="field-error">{{ fieldErrors.customerName }}</small>
        </div>
        <div class="field">
          <label for="o-total">Total (S/)</label>
          <input id="o-total" v-model.number="form.total" type="number" min="0" step="0.01" :disabled="saving" />
          <small v-if="fieldErrors.total" class="field-error">{{ fieldErrors.total }}</small>
        </div>
      </div>

      <p v-if="formError" class="error" role="alert" aria-live="polite">{{ formError }}</p>

      <div class="form-actions">
        <button type="submit" class="primary" :disabled="saving">
          {{ saving ? 'Guardando...' : 'Guardar' }}
        </button>
        <button type="button" class="secondary" :disabled="saving" @click="closeForm">
          Cancelar
        </button>
      </div>
    </form>

    <!-- Tabla -->
    <div class="table-wrap">
      <p v-if="store.loading" class="muted">Cargando pedidos...</p>
      <p v-else-if="filtered.length === 0" class="muted">No hay pedidos.</p>
      <table v-else class="table">
        <thead>
          <tr>
            <th>Código</th>
            <th>Cliente</th>
            <th>Fecha</th>
            <th class="num">Total</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="o in paged" :key="o.code">
            <td><code>{{ o.code }}</code></td>
            <td>{{ o.customer }}</td>
            <td>{{ o.date }}</td>
            <td class="num">{{ formatCurrency(o.total) }}</td>
            <td>
              <span :class="statusClass(o.status)">{{ o.status }}</span>
            </td>
            <td class="actions">
              <select
                :value="o.status"
                :disabled="statusUpdating === o.code"
                aria-label="Cambiar estado"
                @change="onChangeStatus(o, $event)"
              >
                <option v-for="s in STATUSES" :key="s" :value="s">{{ s }}</option>
              </select>
              <button type="button" class="link danger" @click="onDelete(o)">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Paginación -->
    <nav v-if="filtered.length > pageSize" class="pager" aria-label="Paginación">
      <button type="button" :disabled="page === 1" @click="goToPage(page - 1)">Anterior</button>
      <span>Página {{ page }} de {{ totalPages }}</span>
      <button type="button" :disabled="page === totalPages" @click="goToPage(page + 1)">Siguiente</button>
    </nav>
  </section>
</template>

<style scoped>
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
}

.filters {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.filters input,
.filters select {
  padding: 0.5rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
}

.error {
  margin: 0 0 1rem;
  padding: 0.6rem 0.75rem;
  background: #fef2f2;
  color: var(--color-danger);
  border: 1px solid #fecaca;
  border-radius: var(--radius);
}

.form-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1rem;
  margin-bottom: 1rem;
}

.form-card h2 {
  margin: 0 0 0.75rem;
  font-size: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.75rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.field label {
  font-size: 0.85rem;
  font-weight: 600;
}

.field input {
  padding: 0.5rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
}

.field-error {
  color: var(--color-danger);
  font-size: 0.78rem;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.9rem;
}

.table-wrap {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
}

.table th,
.table td {
  padding: 0.6rem 0.75rem;
  border-bottom: 1px solid var(--color-border);
  text-align: left;
  font-size: 0.9rem;
}

.table th {
  background: #f8fafc;
  font-weight: 600;
}

.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.primary {
  padding: 0.55rem 0.9rem;
  border: none;
  border-radius: var(--radius);
  background: var(--color-primary);
  color: #fff;
  cursor: pointer;
}

.primary:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.primary:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.secondary {
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  cursor: pointer;
}

.link {
  background: none;
  border: none;
  color: var(--color-primary);
  cursor: pointer;
  padding: 0;
  font-size: 0.88rem;
}

.link.danger {
  color: var(--color-danger);
}

.muted {
  color: var(--color-muted);
}

.badge {
  display: inline-block;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
}

.badge-pendiente { background: #fef3c7; color: #92400e; }
.badge-procesando { background: #dbeafe; color: #1e40af; }
.badge-enviado { background: #ede9fe; color: #5b21b6; }
.badge-entregado { background: #dcfce7; color: #166534; }

.pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1rem;
  font-size: 0.88rem;
}

.pager button {
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  cursor: pointer;
}

.pager button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>