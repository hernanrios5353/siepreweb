<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useProductsStore } from '@/stores/products.store';
import { HttpError } from '@/services/http';
import { formatCurrency } from '@/utils/formatters';
import type { CreateProductDto, Product } from '@/types/product';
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

const store = useProductsStore();

onMounted(() => {
  void store.fetchAll();
});

// ---- Filtros ----
const search = ref('');
const categoryFilter = ref('');

const categoryOptions = computed(() => {
  const set = new Set(store.items.map((p) => p.category));
  return [
    { value: '', label: 'Todas las categorías' },
    ...Array.from(set).sort().map((c) => ({ value: c, label: c })),
  ];
});

const filtered = computed(() => {
  const term = search.value.trim().toLowerCase();
  return store.items.filter((p) => {
    const matchesTerm =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term);
    const matchesCategory =
      !categoryFilter.value || p.category === categoryFilter.value;
    return matchesTerm && matchesCategory;
  });
});

function clearFilters(): void {
  search.value = '';
  categoryFilter.value = '';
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

// ---- Formulario en modal ----
interface FormState {
  name: string;
  category: string;
  stock: number;
  price: number;
}

const emptyForm = (): FormState => ({
  name: '',
  category: '',
  stock: 0,
  price: 0,
});

const showForm = ref(false);
const editingId = ref<string | null>(null);
const form = reactive<FormState>(emptyForm());
const fieldErrors = reactive<Record<keyof FormState, string>>({
  name: '',
  category: '',
  stock: '',
  price: '',
});
const formError = ref<string | null>(null);
const saving = ref(false);

function resetErrors(): void {
  fieldErrors.name = '';
  fieldErrors.category = '';
  fieldErrors.stock = '';
  fieldErrors.price = '';
  formError.value = null;
}

function openCreate(): void {
  editingId.value = null;
  Object.assign(form, emptyForm());
  resetErrors();
  showForm.value = true;
}

function openEdit(product: Product): void {
  editingId.value = product.id;
  Object.assign(form, {
    name: product.name,
    category: product.category,
    stock: product.stock,
    price: product.price,
  });
  resetErrors();
  showForm.value = true;
}

function closeForm(): void {
  showForm.value = false;
  editingId.value = null;
  resetErrors();
}

function validate(): boolean {
  resetErrors();
  let ok = true;

  if (form.name.trim().length < 2) {
    fieldErrors.name = 'Mínimo 2 caracteres.';
    ok = false;
  }
  if (form.category.trim().length < 2) {
    fieldErrors.category = 'Mínimo 2 caracteres.';
    ok = false;
  }
  if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
    fieldErrors.stock = 'Entero mayor o igual a 0.';
    ok = false;
  }
  const price = Number(form.price);
  if (Number.isNaN(price) || price <= 0) {
    fieldErrors.price = 'Mayor que 0.';
    ok = false;
  } else if (Math.round(price * 100) !== price * 100) {
    fieldErrors.price = 'Máximo 2 decimales.';
    ok = false;
  }
  return ok;
}

async function onSubmit(): Promise<void> {
  if (!validate()) return;
  saving.value = true;
  formError.value = null;

  const dto: CreateProductDto = {
    name: form.name.trim(),
    category: form.category.trim(),
    stock: Number(form.stock),
    price: Number(form.price),
  };

  try {
    if (editingId.value) {
      await store.update(editingId.value, dto);
    } else {
      await store.create(dto);
    }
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

// ---- Eliminar con confirmación ----
const confirmOpen = ref(false);
const productToDelete = ref<Product | null>(null);
const deleting = ref(false);

function askDelete(product: Product): void {
  productToDelete.value = product;
  confirmOpen.value = true;
}

function cancelDelete(): void {
  confirmOpen.value = false;
  productToDelete.value = null;
}

async function confirmDelete(): Promise<void> {
  const target = productToDelete.value;
  if (!target) return;

  deleting.value = true;
  store.error = null;
  try {
    await store.remove(target.id);
    confirmOpen.value = false;
    productToDelete.value = null;
  } catch (error) {
    if (error instanceof HttpError) {
      store.error = error.message;
    } else {
      store.error = 'No se pudo eliminar el producto.';
    }
  } finally {
    deleting.value = false;
  }
}

function stockVariant(stock: number): 'success' | 'warning' | 'danger' {
  if (stock === 0) return 'danger';
  if (stock <= 10) return 'warning';
  return 'success';
}
</script>

<template>
  <section class="page">
    <header class="page__head">
      <div>
        <h1 class="page__title">Productos</h1>
        <p class="page__subtitle">Catálogo de útiles y materiales</p>
      </div>
      <UiButton @click="openCreate">Nuevo producto</UiButton>
    </header>

    <div class="toolbar">
      <div class="toolbar__search">
        <UiInput
          v-model="search"
          type="search"
          placeholder="Buscar por nombre o categoría"
          aria-label="Buscar productos"
        />
      </div>
      <div class="toolbar__select">
        <UiSelect
          v-model="categoryFilter"
          :options="categoryOptions"
          aria-label="Filtrar por categoría"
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
        <UiSpinner /> <span class="muted">Cargando productos...</span>
      </div>

      <UiEmptyState
        v-else-if="store.items.length === 0"
        title="Aún no hay productos"
        description="Crea el primer producto del catálogo."
      >
        <template #action>
          <UiButton @click="openCreate">Nuevo producto</UiButton>
        </template>
      </UiEmptyState>

      <UiEmptyState
        v-else-if="filtered.length === 0"
        title="Sin coincidencias"
        description="Ningún producto coincide con el filtro actual."
      >
        <template #action>
          <UiButton variant="secondary" @click="clearFilters">Limpiar filtros</UiButton>
        </template>
      </UiEmptyState>

      <div v-else class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Categoría</th>
              <th class="num">Stock</th>
              <th class="num">Precio</th>
              <th class="actions-col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in paged" :key="p.id">
              <td class="strong">{{ p.name }}</td>
              <td>{{ p.category }}</td>
              <td class="num">
                <UiBadge :variant="stockVariant(p.stock)">{{ p.stock }}</UiBadge>
              </td>
              <td class="num">{{ formatCurrency(p.price) }}</td>
              <td class="actions-col">
                <UiButton variant="ghost" size="sm" @click="openEdit(p)">Editar</UiButton>
                <UiButton variant="ghost" size="sm" @click="askDelete(p)">Eliminar</UiButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template v-if="filtered.length > pageSize" #footer>
        <UiPagination :page="page" :total-pages="totalPages" @change="onPageChange" />
      </template>
    </UiCard>

    <!-- Modal formulario crear/editar -->
    <UiModal
      v-model:open="showForm"
      :title="editingId ? 'Editar producto' : 'Nuevo producto'"
      @close="closeForm"
    >
      <form id="product-form" class="form-grid" novalidate @submit.prevent="onSubmit">
        <UiInput
          v-model="form.name"
          label="Nombre"
          id="p-name"
          :error="fieldErrors.name"
          :disabled="saving"
        />
        <UiInput
          v-model="form.category"
          label="Categoría"
          id="p-category"
          :error="fieldErrors.category"
          :disabled="saving"
        />
        <UiInput
          v-model="form.stock"
          label="Stock"
          id="p-stock"
          type="number"
          :min="0"
          step="1"
          :error="fieldErrors.stock"
          :disabled="saving"
        />
        <UiInput
          v-model="form.price"
          label="Precio (S/)"
          id="p-price"
          type="number"
          :min="0"
          step="0.01"
          :error="fieldErrors.price"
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
        <UiButton type="submit" form="product-form" :loading="saving" :disabled="saving">
          Guardar
        </UiButton>
      </template>
    </UiModal>

    <!-- Confirmación de eliminación -->
    <UiConfirmDialog
      v-model:open="confirmOpen"
      title="Eliminar producto"
      :message="productToDelete ? `¿Eliminar el producto &quot;${productToDelete.name}&quot;? Esta acción no se puede deshacer.` : ''"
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
  gap: 0.25rem;
  justify-content: flex-end;
  align-items: center;
}

@media (max-width: 720px) {
  .toolbar {
    grid-template-columns: 1fr;
  }
}
</style>