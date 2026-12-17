import { defineStore } from 'pinia';
import { ref } from 'vue';
import { HttpError } from '@/services/http';
import {
  createProduct,
  deleteProduct,
  listProducts,
  updateProduct,
} from '@/services/products.service';
import type { CreateProductDto, Product, UpdateProductDto } from '@/types/product';

function toMessage(error: unknown): string {
  if (error instanceof HttpError) {
    return error.status === 0
      ? 'No se pudo conectar con el servidor.'
      : error.message;
  }
  return 'Ocurrió un error inesperado.';
}

export const useProductsStore = defineStore('products', () => {
  const items = ref<Product[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchAll(): Promise<void> {
    loading.value = true;
    error.value = null;
    try {
      items.value = await listProducts();
    } catch (e) {
      error.value = toMessage(e);
    } finally {
      loading.value = false;
    }
  }

  async function create(dto: CreateProductDto): Promise<Product> {
    const created = await createProduct(dto);
    items.value = [created, ...items.value];
    return created;
  }

  async function update(id: string, dto: UpdateProductDto): Promise<Product> {
    const updated = await updateProduct(id, dto);
    const idx = items.value.findIndex((p) => p.id === id);
    if (idx >= 0) items.value[idx] = updated;
    return updated;
  }

  async function remove(id: string): Promise<void> {
    await deleteProduct(id);
    items.value = items.value.filter((p) => p.id !== id);
  }

  return { items, loading, error, fetchAll, create, update, remove };
});