<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { HttpError } from '@/services/http';
import UiInput from '@/components/ui/UiInput.vue';
import UiButton from '@/components/ui/UiButton.vue';
import UiAlert from '@/components/ui/UiAlert.vue';

const router = useRouter();
const auth = useAuthStore();

const form = reactive({
  email: '',
  password: '',
});

const localError = ref<string | null>(null);
const serverError = ref<string | null>(null);

function validate(): boolean {
  localError.value = null;

  if (!form.email.trim()) {
    localError.value = 'El correo es obligatorio.';
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email.trim())) {
    localError.value = 'Ingresa un correo vÃƒÂ¡lido.';
    return false;
  }

  if (form.password.length < 8) {
    localError.value = 'La contraseÃƒÂ±a debe tener al menos 8 caracteres.';
    return false;
  }

  return true;
}

async function onSubmit(): Promise<void> {
  serverError.value = null;

  if (!validate()) return;

  try {
    await auth.login({
      email: form.email.trim().toLowerCase(),
      password: form.password,
    });
    await router.push({ name: 'dashboard' });
  } catch (error) {
    if (error instanceof HttpError) {
      serverError.value =
        error.status === 0
          ? 'No se pudo conectar con el servidor.'
          : error.message;
    } else {
      {
        console.error('Login error detalle:', error);
        const detail = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
        serverError.value = `Error: ${detail}`;
      }
    }
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-card" aria-labelledby="login-title">
      <div class="login-brand">
        <span class="login-brand__mark" aria-hidden="true">S</span>
        <div>
          <h1 id="login-title" class="login-title">SiePrep GestiÃƒÂ³n</h1>
          <p class="login-subtitle">Accede con tu cuenta institucional</p>
        </div>
      </div>

      <p class="build-tag" data-build="v2">Build v2 â€” Cloudflare Tunnel</p>

      <form class="login-form" novalidate @submit.prevent="onSubmit">
        <UiInput
          v-model="form.email"
          label="Correo electrÃƒÂ³nico"
          type="email"
          id="email"
          autocomplete="email"
          placeholder="usuario@correo.com"
          :disabled="auth.loading"
          required
        />

        <UiInput
          v-model="form.password"
          label="ContraseÃƒÂ±a"
          type="text"
          id="password"
          autocomplete="current-password"
          placeholder="Ã¢â‚¬Â¢Ã¢â‚¬Â¢Ã¢â‚¬Â¢Ã¢â‚¬Â¢Ã¢â‚¬Â¢Ã¢â‚¬Â¢Ã¢â‚¬Â¢Ã¢â‚¬Â¢"
          :disabled="auth.loading"
          required
        />

        <UiAlert v-if="localError || serverError" variant="error">
          {{ localError || serverError }}
        </UiAlert>

        <UiButton type="submit" :loading="auth.loading" :disabled="auth.loading">
          {{ auth.loading ? 'Ingresando...' : 'Ingresar' }}
        </UiButton>
      </form>

      <p class="login-foot">Laboratorio tÃƒÂ©cnico Ã¢â‚¬â€ Vue 3 + TypeScript + JWT</p>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 100%;
  display: grid;
  place-items: center;
  padding: var(--space-5);
  background:
    radial-gradient(1200px 600px at 10% -10%, rgba(37, 99, 235, 0.12), transparent 60%),
    radial-gradient(900px 500px at 110% 110%, rgba(2, 132, 199, 0.10), transparent 60%),
    var(--color-bg);
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: var(--space-8);
}

.login-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: var(--space-6);
}

.login-brand__mark {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--color-primary);
  color: #fff;
  font-size: 1.3rem;
  font-weight: 800;
  box-shadow: var(--shadow-md);
}

.login-title {
  font-size: var(--text-xl);
}

.login-subtitle {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.login-foot {
  margin-top: var(--space-5);
  text-align: center;
  color: var(--color-muted);
  font-size: var(--text-xs);
}
  .build-tag {
    display: inline-block;
    margin: 0 0 var(--space-3);
    padding: 0.15rem 0.5rem;
    font-size: var(--text-xs);
    font-weight: 600;
    color: #1d4ed8;
    background: #e0e7ff;
    border-radius: 999px;
  }
</style>