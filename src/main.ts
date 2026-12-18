import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';


import { setUnauthorizedHandler } from '@/services/http';
import { useAuthStore } from '@/stores/auth.store';
import '@/assets/styles/base.css'; // Importa los estilos y variables CSS globales de la aplicación

// Crea la instancia principal de Vue tomando App.vue como componente raíz
const app = createApp(App);

// Crea la instancia de Pinia para habilitar la gestión de estado global (stores)
const pinia = createPinia();

// Registra los plugins globales en la aplicación antes de montarla
app.use(pinia);
app.use(router);

// Obtiene el store de autenticación pasando `pinia` explícitamente (necesario fuera de componentes .vue)
const auth = useAuthStore(pinia);

// Configura qué debe ocurrir globalmente cuando cualquier petición protegida devuelva un 401 (token expirado/inválido)
setUnauthorizedHandler(() => {
  auth.logout(); // Limpia el token y los datos del usuario en memoria y localStorage
  // Redirige al login solo si el usuario no está ya en esa pantalla, evitando navegaciones redundantes
  if (router.currentRoute.value.name !== 'login') {
    router.push({ name: 'login' });
  }
});

// Inyecta y renderiza la aplicación completa dentro del elemento <div id="app"> del index.html
app.mount('#app');