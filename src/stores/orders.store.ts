import { defineStore } from 'pinia';
import { ref } from 'vue';
import { HttpError } from '@/services/http';
import {
  createOrder,
  deleteOrder,
  listOrders,
  updateOrderStatus,
} from '@/services/orders.service';
import type {
  CreateOrderDto,
  Order,
  OrderStatus,
} from '@/types/order';

function toMessage(error: unknown): string {
  if (error instanceof HttpError) {
    return error.status === 0
      ? 'No se pudo conectar con el servidor.'
      : error.message;
  }
  return 'Ocurrió un error inesperado.';
}

export const useOrdersStore = defineStore('orders', () => {
  const items = ref<Order[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchAll(): Promise<void> {
    loading.value = true;
    error.value = null;
    try {
      items.value = await listOrders();
    } catch (e) {
      error.value = toMessage(e);
    } finally {
      loading.value = false;
    }
  }

  async function create(dto: CreateOrderDto): Promise<Order> {
    const created = await createOrder(dto);
    items.value = [created, ...items.value];
    return created;
  }

  async function changeStatus(code: string, status: OrderStatus): Promise<Order> {
    const updated = await updateOrderStatus(code, { status });
    const idx = items.value.findIndex((o) => o.code === code);
    if (idx >= 0) items.value[idx] = updated;
    return updated;
  }

  async function remove(code: string): Promise<void> {
    await deleteOrder(code);
    items.value = items.value.filter((o) => o.code !== code);
  }

  return { items, loading, error, fetchAll, create, changeStatus, remove };
});