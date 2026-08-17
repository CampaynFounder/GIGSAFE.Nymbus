import { create } from 'zustand';
import { api } from '../lib/api';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'platform_admin' | 'fi_admin' | 'worker';
  tenant_id: string | null;
  tenant_client_id: string | null;
  tenant_name: string | null;
  onboarding_status: string; // 'pending' | 'approved' | 'rejected'
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitializing: boolean; // true while loadFromStorage/refresh is in flight

  login: (token: string, user: AuthUser) => void;
  logout: () => void;
  loadFromStorage: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  isInitializing: true,

  login: (token, user) => {
    localStorage.setItem('gigsafe_token', token);
    localStorage.setItem('gigsafe_user', JSON.stringify(user));
    set({ token, user, isAuthenticated: true, isInitializing: false });
  },

  logout: () => {
    localStorage.removeItem('gigsafe_token');
    localStorage.removeItem('gigsafe_user');
    set({ token: null, user: null, isAuthenticated: false, isInitializing: false });
  },

  loadFromStorage: async () => {
    const token = localStorage.getItem('gigsafe_token');
    const userStr = localStorage.getItem('gigsafe_user');
    if (!token || !userStr) {
      set({ isInitializing: false });
      return;
    }

    try {
      const cachedUser = JSON.parse(userStr) as AuthUser;
      // Optimistically hydrate from cache, then reconcile with the DB
      set({ token, user: cachedUser, isAuthenticated: true });
      await get().refreshUser();
    } catch {
      localStorage.removeItem('gigsafe_token');
      localStorage.removeItem('gigsafe_user');
      set({ token: null, user: null, isAuthenticated: false });
    } finally {
      set({ isInitializing: false });
    }
  },

  // Pulls the current profile from the DB (via /api/auth/me) so onboarding
  // status, tenant assignment, etc. always reflect real backend state —
  // never a stale JWT claim or client-side cache.
  refreshUser: async () => {
    try {
      const { user } = await api.auth.me();
      localStorage.setItem('gigsafe_user', JSON.stringify(user));
      set({ user, isAuthenticated: true });
    } catch {
      // Token invalid/expired — force logout
      localStorage.removeItem('gigsafe_token');
      localStorage.removeItem('gigsafe_user');
      set({ token: null, user: null, isAuthenticated: false });
    }
  },
}));
