<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useProductsStore } from '@/stores/products.store';
import { HttpError } from '@/services/http';
import { formatCurrency } from '@/utils/formatters';
import type { CreateProductDto, Product } from '@/types/product';

const store = useProductsStore();

onMounted(() => {
  void store.fetchAll();
});

// ---- Filtros ----
const search = ref('');
const categoryFilter = ref('');

const categories = computed(() => {
  const set = new Set(store.items.map((p) => p.category));
  return Array.from(set).sort();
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

// ---- Formulario ----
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

async function onDelete(product: Product): Promise<void> {
  const confirmed = window.confirm(
    `¿Eliminar el producto "${product.name}"?`,
  );
  if (!confirmed) return;
  try {
    await store.remove(product.id);
  } catch (error) {
    if (error instanceof HttpError) {
      store.error = error.message;
    } else {
      store.error = 'No se pudo eliminar el producto.';
    }
  }
}
</script>

<template>
  <section>
    <header class="head">
      <h1>Productos</h1>
      <button class="primary" type="button" @click="openCreate">
        Nuevo producto
      </button>
    </header>

    <div class="filters">
      <input
        v-model="search"
        type="search"
        placeholder="Buscar por nombre o categoría"
        aria-label="Buscar productos"
      />
      <select v-model="categoryFilter" aria-label="Filtrar por categoría">
        <option value="">Todas las categorías</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
    </div>

    <p v-if="store.error" class="error" role="alert" aria-live="polite">
      {{ store.error }}
      <button type="button" class="link" @click="store.fetchAll()">Reintentar</button>
    </p>

    <!-- Formulario inline -->
    <form v-if="showForm" class="form-card" novalidate @submit.prevent="onSubmit">
      <h2>{{ editingId ? 'Editar producto' : 'Nuevo producto' }}</h2>

      <div class="grid">
        <div class="field">
          <label for="p-name">Nombre</label>
          <input id="p-name" v-model="form.name" type="text" :disabled="saving" />
          <small v-if="fieldErrors.name" class="field-error">{{ fieldErrors.name }}</small>
        </div>
        <div class="field">
          <label for="p-category">Categoría</label>
          <input id="p-category" v-model="form.category" type="text" :disabled="saving" />
          <small v-if="fieldErrors.category" class="field-error">{{ fieldErrors.category }}</small>
        </div>
        <div class="field">
          <label for="p-stock">Stock</label>
          <input id="p-stock" v-model.number="form.stock" type="number" min="0" step="1" :disabled="saving" />
          <small v-if="fieldErrors.stock" class="field-error">{{ fieldErrors.stock }}</small>
        </div>
        <div class="field">
          <label for="p-price">Precio (S/)</label>
          <input id="p-price" v-model.number="form.price" type="number" min="0" step="0.01" :disabled="saving" />
          <small v-if="fieldErrors.price" class="field-error">{{ fieldErrors.price }}</small>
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
      <p v-if="store.loading" class="muted">Cargando productos...</p>
      <p v-else-if="filtered.length === 0" class="muted">No hay productos.</p>
      <table v-else class="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th class="num">Stock</th>
            <th class="num">Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in paged" :key="p.id">
            <td>{{ p.name }}</td>
            <td>{{ p.category }}</td>
            <td class="num">{{ p.stock }}</td>
            <td class="num">{{ formatCurrency(p.price) }}</td>
            <td class="actions">
              <button type="button" class="link" @click="openEdit(p)">Editar</button>
              <button type="button" class="link danger" @click="onDelete(p)">Eliminar</button>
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
  gap: 0.5rem;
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