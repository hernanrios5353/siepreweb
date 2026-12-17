<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import { HttpError } from '@/services/http';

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
    localError.value = 'Ingresa un correo válido.';
    return false;
  }

  if (form.password.length < 8) {
    localError.value = 'La contraseña debe tener al menos 8 caracteres.';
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
      serverError.value = 'Ocurrió un error inesperado.';
    }
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-card" aria-labelledby="login-title">
      <h1 id="login-title" class="login-title">Iniciar sesión</h1>
      <p class="login-subtitle">Accede a SiePrep Gestión</p>

      <form class="login-form" novalidate @submit.prevent="onSubmit">
        <div class="field">
          <label for="email">Correo electrónico</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="usuario@correo.com"
            :disabled="auth.loading"
            required
          />
        </div>

        <div class="field">
          <label for="password">Contraseña</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            name="password"
            autocomplete="current-password"
            placeholder="••••••••"
            :disabled="auth.loading"
            required
          />
        </div>

        <p
          v-if="localError || serverError"
          class="form-error"
          role="alert"
          aria-live="polite"
        >
          {{ localError || serverError }}
        </p>

        <button type="submit" class="submit-btn" :disabled="auth.loading">
          {{ auth.loading ? 'Ingresando...' : 'Ingresar' }}
        </button>
      </form>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 100%;
  display: grid;
  place-items: center;
  padding: 1.5rem;
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 2rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.login-title {
  margin: 0 0 0.25rem;
  font-size: 1.5rem;
}

.login-subtitle {
  margin: 0 0 1.5rem;
  color: var(--color-muted);
  font-size: 0.9rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field label {
  font-size: 0.875rem;
  font-weight: 600;
}

.field input {
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.field input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.field input:disabled {
  background: #f3f4f6;
  cursor: not-allowed;
}

.form-error {
  margin: 0;
  padding: 0.6rem 0.75rem;
  border-radius: var(--radius);
  background: #fef2f2;
  color: var(--color-danger);
  font-size: 0.85rem;
  border: 1px solid #fecaca;
}

.submit-btn {
  margin-top: 0.5rem;
  padding: 0.7rem 1rem;
  border: none;
  border-radius: var(--radius);
  background: var(--color-primary);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;
}

.submit-btn:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.submit-btn:focus-visible {
  outline: 3px solid rgba(37, 99, 235, 0.35);
  outline-offset: 2px;
}

.submit-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}
</style>