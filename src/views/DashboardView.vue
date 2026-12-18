<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth.store';
import { useProductsStore } from '@/stores/products.store';
import { useOrdersStore } from '@/stores/orders.store';
import { formatCurrency } from '@/utils/formatters';
import type { OrderStatus } from '@/types/order';
import UiCard from '@/components/ui/UiCard.vue';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiButton from '@/components/ui/UiButton.vue';
import UiAlert from '@/components/ui/UiAlert.vue';
import UiSpinner from '@/components/ui/UiSpinner.vue';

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

const STATUS_ORDER: OrderStatus[] = ['Pendiente', 'Procesando', 'Enviado', 'Entregado'];

const statusVariant: Record<OrderStatus, 'warning' | 'info' | 'neutral' | 'success'> = {
  Pendiente: 'warning',
  Procesando: 'info',
  Enviado: 'neutral',
  Entregado: 'success',
};

const ordersByStatus = computed<Record<OrderStatus, number>>(() => {
  const counts: Record<OrderStatus, number> = {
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

const totalOrders = computed(() => orders.items.length);

const statusRows = computed(() =>
  STATUS_ORDER.map((status) => {
    const count = ordersByStatus.value[status];
    const pct = totalOrders.value === 0 ? 0 : Math.round((count / totalOrders.value) * 100);
    return { status, count, pct, variant: statusVariant[status] };
  }),
);

const totalRevenue = computed(() =>
  orders.items.reduce((sum, o) => sum + o.total, 0),
);

const loading = computed(() => products.loading || orders.loading);
const errorMessage = computed(() => products.error || orders.error);
const displayName = computed(() => auth.user?.name ?? auth.profile?.email ?? 'Usuario');

async function reload(): Promise<void> {
  await Promise.all([products.fetchAll(), orders.fetchAll()]);
}
</script>

<template>
  <section class="dash">
    <header class="dash__head">
      <div>
        <h1 class="dash__title">Dashboard</h1>
        <p class="dash__subtitle">
          Bienvenido, <strong>{{ displayName }}</strong>
          <span v-if="auth.profile"> — rol {{ auth.profile.role }}</span>
        </p>
      </div>
      <UiButton variant="secondary" size="sm" :loading="loading" @click="reload">
        Recargar
      </UiButton>
    </header>

    <UiAlert v-if="errorMessage" variant="error">{{ errorMessage }}</UiAlert>

    <div v-if="loading && products.items.length === 0 && orders.items.length === 0" class="dash__loading">
      <UiSpinner />
      <span>Cargando datos...</span>
    </div>

    <template v-else>
      <div class="kpis">
        <UiCard title="Productos">
          <p class="kpi__value">{{ products.items.length }}</p>
          <p class="kpi__hint">Registrados en catálogo</p>
        </UiCard>

        <UiCard title="Pedidos">
          <p class="kpi__value">{{ orders.items.length }}</p>
          <p class="kpi__hint">Totales registrados</p>
        </UiCard>

        <UiCard title="Ingresos (S/)">
          <p class="kpi__value">{{ formatCurrency(totalRevenue) }}</p>
          <p class="kpi__hint">Suma de pedidos</p>
        </UiCard>
      </div>

      <UiCard title="Pedidos por estado" subtitle="Distribución actual del flujo">
        <ul class="status-list">
          <li v-for="row in statusRows" :key="row.status" class="status-row">
            <div class="status-row__head">
              <UiBadge :variant="row.variant">{{ row.status }}</UiBadge>
              <span class="status-row__count">{{ row.count }}</span>
            </div>
            <div class="bar" role="presentation">
              <span class="bar__fill" :style="{ width: row.pct + '%' }"></span>
            </div>
            <span class="status-row__pct">{{ row.pct }}%</span>
          </li>
        </ul>
      </UiCard>
    </template>
  </section>
</template>

<style scoped>
.dash {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.dash__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.dash__title {
  font-size: var(--text-2xl);
}

.dash__subtitle {
  color: var(--color-muted);
  font-size: var(--text-sm);
  margin-top: 0.2rem;
}

.dash__loading {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: var(--color-muted);
  padding: var(--space-6);
}

.kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-4);
}

.kpi__value {
  font-size: var(--text-2xl);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.kpi__hint {
  color: var(--color-muted);
  font-size: var(--text-xs);
  margin-top: 0.2rem;
}

.status-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.status-row {
  display: grid;
  grid-template-columns: 150px 1fr 48px;
  align-items: center;
  gap: var(--space-3);
}

.status-row__head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.status-row__count {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.status-row__pct {
  text-align: right;
  color: var(--color-muted);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}

.bar {
  height: 8px;
  border-radius: var(--radius-full);
  background: #eef2f7;
  overflow: hidden;
}

.bar__fill {
  display: block;
  height: 100%;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  transition: width var(--transition-normal);
}

@media (max-width: 600px) {
  .status-row {
    grid-template-columns: 1fr;
    gap: 0.35rem;
  }

  .status-row__pct {
    text-align: left;
  }
}
</style>