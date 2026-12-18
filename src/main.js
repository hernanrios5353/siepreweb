import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { setUnauthorizedHandler } from '@/services/http';
import { useAuthStore } from '@/stores/auth.store';
import '@/assets/styles/base.css';
function bootstrap() {
    const app = createApp(App);
    const pinia = createPinia();
    app.use(pinia);
    app.use(router);
    const auth = useAuthStore(pinia);
    setUnauthorizedHandler(() => {
        auth.logout();
        if (router.currentRoute.value.name !== 'login') {
            router.push({ name: 'login' });
        }
    });
    app.mount('#app');
}
const isCordova = typeof window !== 'undefined' && 'cordova' in window;
if (isCordova) {
    document.addEventListener('deviceready', bootstrap, false);
}
else {
    bootstrap();
}
