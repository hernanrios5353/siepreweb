import { defineStore } from 'pinia';
import { ref } from 'vue';
import { HttpError } from '@/services/http';
import { createOrder, deleteOrder, listOrders, updateOrderStatus, } from '@/services/orders.service';
function toMessage(error) {
    if (error instanceof HttpError) {
        return error.status === 0
            ? 'No se pudo conectar con el servidor.'
            : error.message;
    }
    return 'Ocurrió un error inesperado.';
}
export const useOrdersStore = defineStore('orders', () => {
    const items = ref([]);
    const loading = ref(false);
    const error = ref(null);
    async function fetchAll() {
        loading.value = true;
        error.value = null;
        try {
            items.value = await listOrders();
        }
        catch (e) {
            error.value = toMessage(e);
        }
        finally {
            loading.value = false;
        }
    }
    async function create(dto) {
        const created = await createOrder(dto);
        items.value = [created, ...items.value];
        return created;
    }
    async function changeStatus(code, status) {
        const updated = await updateOrderStatus(code, { status });
        const idx = items.value.findIndex((o) => o.code === code);
        if (idx >= 0)
            items.value[idx] = updated;
        return updated;
    }
    async function remove(code) {
        await deleteOrder(code);
        items.value = items.value.filter((o) => o.code !== code);
    }
    return { items, loading, error, fetchAll, create, changeStatus, remove };
});
