<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiButton from '@/components/ui/UiButton.vue';

const router = useRouter();
const auth = useAuthStore();

const initials = computed(() => {
  const name = auth.user?.name?.trim() ?? '';
  if (!name) return '?';
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
});

const roleVariant = computed(() =>
  auth.user?.role === 'ADMIN' ? 'warning' : 'info',
);

function onLogout(): void {
  auth.logout();
  router.push({ name: 'login' });
}
</script>

<template>
  <header class="app-header">
    <div class="brand">
      <span class="brand__mark" aria-hidden="true">S</span>
      <span class="brand__name">SiePrep <span class="brand__accent">Gestión</span></span>
    </div>

    <div class="user-box">
      <span class="avatar" aria-hidden="true">{{ initials }}</span>
      <span class="user-meta">
        <span class="user-name">{{ auth.user?.name ?? 'Usuario' }}</span>
        <UiBadge v-if="auth.user" :variant="roleVariant">{{ auth.user.role }}</UiBadge>
      </span>
      <UiButton variant="secondary" size="sm" @click="onLogout">Cerrar sesión</UiButton>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-5);
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 10;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
}

.brand__mark {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  background: var(--color-primary);
  color: #fff;
  font-size: 0.9rem;
}

.brand__name {
  font-size: var(--text-base);
}

.brand__accent {
  color: var(--color-primary);
}

.user-box {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: 700;
  font-size: 0.8rem;
}

.user-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.1;
}

.user-name {
  font-size: var(--text-sm);
  font-weight: 600;
}

@media (max-width: 720px) {
  .user-meta {
    display: none;
  }

  .brand__accent {
    display: none;
  }
}
</style>