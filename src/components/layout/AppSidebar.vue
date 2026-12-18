<script setup lang="ts">
import { RouterLink } from 'vue-router';

const items = [
  { name: 'dashboard', label: 'Dashboard', icon: 'M3 12l9-8 9 8v8a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z' },
  { name: 'products', label: 'Productos', icon: 'M4 7l8-4 8 4-8 4-8-4zm0 6l8 4 8-4M4 17l8 4 8-4' },
  { name: 'orders', label: 'Pedidos', icon: 'M6 2h12a2 2 0 0 1 2 2v18l-4-2-4 2-4-2-4 2V4a2 2 0 0 1 2-2zm2 6h8M8 12h8M8 16h5' },
] as const;
</script>

<template>
  <aside class="app-sidebar" aria-label="Navegación principal">
    <nav class="nav">
      <RouterLink
        v-for="item in items"
        :key="item.name"
        class="nav-link"
        :to="{ name: item.name }"
        active-class="nav-link--active"
      >
        <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path :d="item.icon" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<style scoped>
.app-sidebar {
  width: var(--sidebar-width);
  flex-shrink: 0;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  padding: var(--space-4) var(--space-2);
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 0.7rem;
  border-radius: var(--radius);
  color: var(--color-text);
  font-size: var(--text-sm);
  font-weight: 500;
  text-decoration: none;
  border-left: 3px solid transparent;
  transition: background var(--transition-fast), color var(--transition-fast);
}

.nav-link:hover {
  background: #f1f5f9;
  text-decoration: none;
}

.nav-link--active {
  background: var(--color-primary-soft);
  color: var(--color-primary);
  border-left-color: var(--color-primary);
  font-weight: 600;
}

.nav-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

@media (max-width: 720px) {
  .app-sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
    padding: var(--space-2);
  }

  .nav {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .nav-link {
    border-left: none;
    border-bottom: 3px solid transparent;
  }

  .nav-link--active {
    border-bottom-color: var(--color-primary);
  }
}
</style>