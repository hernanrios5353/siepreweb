<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <aside class="app-sidebar">
    <nav class="nav">
      <RouterLink class="nav-link" :to="{ name: 'dashboard' }">Dashboard</RouterLink>
      <RouterLink class="nav-link" :to="{ name: 'products' }">Productos</RouterLink>
      <RouterLink class="nav-link" :to="{ name: 'orders' }">Pedidos</RouterLink>
    </nav>
  </aside>
</template>

<style scoped>
.app-sidebar {
  width: 200px;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  padding: 1rem 0.5rem;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.nav-link {
  padding: 0.55rem 0.75rem;
  border-radius: var(--radius);
  color: var(--color-text);
  text-decoration: none;
  font-size: 0.92rem;
}

.nav-link:hover {
  background: #f1f5f9;
}

.nav-link.router-link-active {
  background: var(--color-primary);
  color: #fff;
}
</style>