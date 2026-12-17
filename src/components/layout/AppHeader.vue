<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';

const router = useRouter();
const auth = useAuthStore();

function onLogout(): void {
  auth.logout();
  router.push({ name: 'login' });
}
</script>

<template>
  <header class="app-header">
    <div class="brand">SiePrep Gestión</div>

    <div class="user-box">
      <span v-if="auth.user" class="user-name">
        {{ auth.user.name }} <small>({{ auth.user.role }})</small>
      </span>
      <button class="logout-btn" type="button" @click="onLogout">
        Cerrar sesión
      </button>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.brand {
  font-weight: 700;
  color: var(--color-primary);
}

.user-box {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-name {
  font-size: 0.9rem;
}

.user-name small {
  color: var(--color-muted);
}

.logout-btn {
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
}

.logout-btn:hover {
  border-color: var(--color-danger);
  color: var(--color-danger);
}
</style>