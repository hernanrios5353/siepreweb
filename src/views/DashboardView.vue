<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth.store';
import { useProductsStore } from '@/stores/products.store';
import { useOrdersStore } from '@/stores/orders.store';

const auth = useAuthStore();
const products = useProductsStore();
const orders = useOrdersStore();

onMounted(async () => {
  try {
    await auth.fetchMe();
  } catch {
    // 401 manejado globalmente por http.ts
  }
  await Promise.all([products.fetchAll(), orders.fetchAll()]);
});

const ordersByStatus = computed(() => {
  const counts: Record<string, number> = {
    Pendiente: 0,
    Procesando: 0,
    Enviado: 0,
    Entregado: 0,
  };
  for (const order of orders.items) {
    counts[order.status] = (counts[order.status] ?? 0) + 1;
  }
  return counts;
});

const totalRevenue = computed(() =>
  orders.items.reduce((sum, o) => sum + o.total, 0),
);
</script>

<template>
  <section>
    <h1 class="title">Dashboard</h1>

    <p v-if="auth.profile" class="welcome">
      Bienvenido, <strong>{{ auth.user?.name ?? auth.profile.email }}</strong>
      — rol {{ auth.profile.role }}
    </p>

    <p v-if="products.error || orders.error" class="error" role="alert">
      {{ products.error || orders.error }}
    </p>

    <div class="cards">
      <article class="card">
        <h2>Productos</h2>
        <p class="metric">{{ products.items.length }}</p>
      </article>
      <article class="card">
        <h2>Pedidos</h2>
        <p class="metric">{{ orders.items.length }}</p>
      </article>
      <article class="card">
        <h2>Ingresos (S/)</h2>
        <p class="metric">{{ totalRevenue.toFixed(2) }}</p>
      </article>
    </div>

    <div class="status-panel">
      <h2>Pedidos por estado</h2>
      <ul>
        <li v-for="(count, status) in ordersByStatus" :key="status">
          {{ status }}: <strong>{{ count }}</strong>
        </li>
      </ul>
    </div>

    <div class="actions">
      <button type="button" @click="products.fetchAll(); orders.fetchAll()">
        Recargar
      </button>
    </div>
  </section>
</template>

<style scoped>
.title {
  margin: 0 0 0.5rem;
}

.welcome {
  margin: 0 0 1.25rem;
  color: var(--color-muted);
}

.error {
  margin: 0 0 1rem;
  padding: 0.6rem 0.75rem;
  background: #fef2f2;
  color: var(--color-danger);
  border: 1px solid #fecaca;
  border-radius: var(--radius);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1rem;
}

.card h2 {
  margin: 0 0 0.5rem;
  font-size: 0.9rem;
  color: var(--color-muted);
}

.metric {
  margin: 0;
  font-size: 1.6rem;
  font-weight: 700;
}

.status-panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1rem;
  margin-bottom: 1rem;
}

.status-panel h2 {
  margin: 0 0 0.5rem;
  font-size: 1rem;
}

.status-panel ul {
  margin: 0;
  padding-left: 1.1rem;
}

.actions button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: var(--radius);
  background: var(--color-primary);
  color: #fff;
  cursor: pointer;
}
</style>