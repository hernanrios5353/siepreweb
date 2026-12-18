import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { getStoredToken, request, setStoredToken, } from '@/services/http';
// Llave usada para guardar los datos del usuario en localStorage
const USER_STORAGE_KEY = 'authUser';
// Recupera y parsea el usuario guardado en localStorage al iniciar o recargar la página
function loadStoredUser() {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw)
        return null;
    try {
        return JSON.parse(raw);
    }
    catch {
        // Si el JSON en localStorage está corrupto o fue alterado, devuelve null para evitar errores
        return null;
    }
}
// Define el store global de autenticación con Pinia (Setup Store)
export const useAuthStore = defineStore('auth', () => {
    // --- ESTADO REACTIVO (State) ---
    const user = ref(loadStoredUser()); // Datos completos del usuario (viene de login/register)
    const profile = ref(null); // Datos decodificados del token (viene de /auth/me)
    const accessToken = ref(getStoredToken()); // Token JWT actual en memoria
    const loading = ref(false); // Indica si hay una petición de login o registro en curso
    // --- PROPIEDADES COMPUTADAS (Getters) ---
    // Devuelve true si existe un token activo, false en caso contrario
    const isAuthenticated = computed(() => Boolean(accessToken.value));
    // --- FUNCIONES AUXILIARES INTERNAS ---
    // Sincroniza el estado reactivo del usuario con localStorage (lo borra si recibe null)
    function persistUser(value) {
        user.value = value;
        if (value) {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(value));
        }
        else {
            localStorage.removeItem(USER_STORAGE_KEY);
        }
    }
    // Guarda tanto el token como el usuario en memoria (refs) y en almacenamiento persistente (localStorage)
    function setSession(token, value) {
        accessToken.value = token;
        setStoredToken(token);
        persistUser(value);
    }
    // --- ACCIONES (Actions) ---
    // Inicia sesión enviando credenciales y guarda la sesión recibida
    async function login(dto) {
        loading.value = true;
        try {
            const res = await request('/auth/login', {
                method: 'POST',
                body: dto,
                auth: false, // Ruta pública: no requiere token previo
            });
            setSession(res.accessToken, res.user);
        }
        finally {
            // Se ejecuta siempre (haya éxito o error) para apagar el estado de carga
            loading.value = false;
        }
    }
    // Registra un nuevo usuario y lo deja autenticado automáticamente con el token devuelto
    async function register(dto) {
        loading.value = true;
        try {
            const res = await request('/auth/register', {
                method: 'POST',
                body: dto,
                auth: false, // Ruta pública: no requiere token previo
            });
            setSession(res.accessToken, res.user);
        }
        finally {
            loading.value = false;
        }
    }
    // Consulta el endpoint protegido /auth/me para validar el token y obtener el perfil activo
    async function fetchMe() {
        const res = await request('/auth/me');
        profile.value = res.user;
    }
    // Cierra la sesión limpiando el estado en memoria y borrando datos de localStorage
    function logout() {
        accessToken.value = null;
        profile.value = null;
        setStoredToken(null);
        persistUser(null);
    }
    // Expone el estado, getters y acciones para que puedan usarse en componentes y guards de rutas
    return {
        user,
        profile,
        accessToken,
        loading,
        isAuthenticated,
        login,
        register,
        fetchMe,
        logout,
    };
});
