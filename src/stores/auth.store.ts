import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import {
  getStoredToken,
  request,
  setStoredToken,
} from '@/services/http';
import type {
  AuthUser,
  AuthenticatedUser,
  LoginDto,
  LoginResponse,
  MeResponse,
  RegisterDto,
  RegisterResponse,
} from '@/types/auth';

const USER_STORAGE_KEY = 'authUser';

function loadStoredUser(): AuthUser | null {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(loadStoredUser());
  const profile = ref<AuthenticatedUser | null>(null);
  const accessToken = ref<string | null>(getStoredToken());
  const loading = ref(false);

  const isAuthenticated = computed(() => Boolean(accessToken.value));

  function persistUser(value: AuthUser | null): void {
    user.value = value;
    if (value) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(value));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  }

  function setSession(token: string, value: AuthUser): void {
    accessToken.value = token;
    setStoredToken(token);
    persistUser(value);
  }

  async function login(dto: LoginDto): Promise<void> {
    loading.value = true;
    try {
      const res = await request<LoginResponse>('/auth/login', {
        method: 'POST',
        body: dto,
        auth: false,
      });
      setSession(res.accessToken, res.user);
    } finally {
      loading.value = false;
    }
  }

  async function register(dto: RegisterDto): Promise<void> {
    loading.value = true;
    try {
      const res = await request<RegisterResponse>('/auth/register', {
        method: 'POST',
        body: dto,
        auth: false,
      });
      setSession(res.accessToken, res.user);
    } finally {
      loading.value = false;
    }
  }

  async function fetchMe(): Promise<void> {
    const res = await request<MeResponse>('/auth/me');
    profile.value = res.user;
  }

  function logout(): void {
    accessToken.value = null;
    profile.value = null;
    setStoredToken(null);
    persistUser(null);
  }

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