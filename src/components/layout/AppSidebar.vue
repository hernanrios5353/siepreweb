<script setup lang="ts">
import { RouterLink } from 'vue-router';

const props = defineProps<{ collapsed: boolean }>();
const emit = defineEmits<{ (e: 'toggle'): void }>();

const items = [
  { name: 'dashboard', label: 'Dashboard', icon: 'M3 12l9-8 9 8v8a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z' },
  { name: 'products', label: 'Productos', icon: 'M4 7l8-4 8 4-8 4-8-4zm0 6l8 4 8-4M4 17l8 4 8-4' },
  { name: 'orders', label: 'Pedidos', icon: 'M6 2h12a2 2 0 0 1 2 2v18l-4-2-4 2-4-2-4 2V4a2 2 0 0 1 2-2zm2 6h8M8 12h8M8 16h5' },
] as const;

function onToggle(): void {
  emit('toggle');
}
</script>

<template>
  <aside
    class="app-sidebar"
    :class="{ 'app-sidebar--collapsed': collapsed }"
    aria-label="Navegación principal"
    @dblclick="onToggle"
  >
    <div class="sidebar-top">
      <button
        type="button"
        class="collapse-btn"
        :aria-expanded="!collapsed"
        aria-controls="main-nav"
        :title="collapsed ? 'Expandir menú' : 'Contraer menú'"
        @click="onToggle"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>

    <nav id="main-nav" class="nav">
      <RouterLink
        v-for="item in items"
        :key="item.name"
        class="nav-link"
        :to="{ name: item.name }"
        active-class="nav-link--active"
        :title="collapsed ? item.label : undefined"
      >
        <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path :d="item.icon" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="nav-label">{{ item.label }}</span>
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
  padding: var(--space-3) var(--space-2);
  transition: width var(--transition-normal);
  user-select: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.app-sidebar--collapsed {
  width: 64px;
}

.sidebar-top {
  display: flex;
  justify-content: flex-end;
}

.app-sidebar--collapsed .sidebar-top {
  justify-content: center;
}

.collapse-btn {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-muted);
  display: grid;
  place-items: center;
  transition: transform var(--transition-fast), background var(--transition-fast);
}

.collapse-btn:hover {
  background: #f1f5f9;
}

.collapse-btn svg {
  width: 16px;
  height: 16px;
}

.app-sidebar--collapsed .collapse-btn svg {
  transform: rotate(180deg);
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
  white-space: nowrap;
  overflow: hidden;
}

.app-sidebar--collapsed .nav-link {
  justify-content: center;
  padding: 0.6rem 0;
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

.nav-label {
  transition: opacity var(--transition-fast);
}

.app-sidebar--collapsed .nav-label {
  display: none;
}

@media (max-width: 720px) {
  .app-sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
    padding: var(--space-2) var(--space-3);
  }

  .app-sidebar--collapsed {
    width: 100%;
  }

  .sidebar-top {
    display: none;
  }

  .nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .nav-link {
    border-left: none;
    border-bottom: 3px solid transparent;
    padding: 0.55rem 0.85rem;
    border-radius: var(--radius);
    background: #f8fafc;
  }

  .nav-link--active {
    border-bottom-color: var(--color-primary);
    background: var(--color-primary-soft);
  }

  .app-sidebar--collapsed .nav-label {
    display: inline;
  }
}
</style>