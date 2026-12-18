<script setup lang="ts">
import { RouterView } from 'vue-router';
import AppHeader from './AppHeader.vue';
import AppSidebar from './AppSidebar.vue';
import { useSidebar } from '@/composables/useSidebar';

const { collapsed, toggle } = useSidebar();
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <div class="app-body">
      <AppSidebar :collapsed="collapsed" @toggle="toggle" />
      <main class="app-content">
        <div class="app-content__inner">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  background: var(--color-bg);
}

.app-body {
  display: flex;
  flex: 1;
  min-height: 0;
}

.app-content {
  flex: 1;
  padding: var(--space-6);
  overflow: auto;
}

.app-content__inner {
  max-width: 1100px;
  margin-inline: auto;
}

@media (max-width: 720px) {
  .app-body {
    flex-direction: column;
  }

  .app-content {
    padding: var(--space-4);
  }
}
</style>