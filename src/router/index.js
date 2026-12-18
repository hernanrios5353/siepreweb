import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';
import AppLayout from '@/components/layout/AppLayout.vue';
const isCordova = typeof window !== 'undefined' && 'cordova' in window;
const router = createRouter({
    history: isCordova
        ? createWebHashHistory()
        : createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', redirect: '/dashboard' },
        {
            path: '/login',
            name: 'login',
            component: () => import('@/views/LoginView.vue'),
            meta: { requiresAuth: false },
        },
        {
            path: '/',
            component: AppLayout,
            meta: { requiresAuth: true },
            children: [
                {
                    path: 'dashboard',
                    name: 'dashboard',
                    component: () => import('@/views/DashboardView.vue'),
                },
                {
                    path: 'products',
                    name: 'products',
                    component: () => import('@/views/ProductsView.vue'),
                },
                {
                    path: 'orders',
                    name: 'orders',
                    component: () => import('@/views/OrdersView.vue'),
                },
            ],
        },
        { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
    ],
});
router.beforeEach((to) => {
    const auth = useAuthStore();
    if (to.meta.requiresAuth && !auth.isAuthenticated) {
        return { name: 'login' };
    }
    if (to.name === 'login' && auth.isAuthenticated) {
        return { name: 'dashboard' };
    }
    return true;
});
export default router;
