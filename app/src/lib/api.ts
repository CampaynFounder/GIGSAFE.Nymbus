/**
 * API client for GIGSAFE backend
 * All requests go through this to attach auth headers
 */

const BASE_URL = '';  // Same origin — Cloudflare Functions handle /api/*

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('gigsafe_token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    localStorage.removeItem('gigsafe_token');
    localStorage.removeItem('gigsafe_user');
    window.location.href = '/login';
    throw new Error('Unauthorized');
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }

  return res.json();
}

// Auth
export const api = {
  auth: {
    login: (email: string, password: string) =>
      request<{ token: string; user: any }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),
    register: (data: { email: string; password: string; name: string; role: string; tenant_client_id?: string }) =>
      request<{ token: string; user: any }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    me: () => request<{ user: any }>('/api/auth/me'),
  },

  // Public tenant directory (for worker signup)
  publicTenants: {
    list: () => request<{ tenants: any[] }>('/api/tenants/list'),
  },

  // Platform admin
  platform: {
    getTenants: () => request<{ tenants: any[] }>('/api/platform/tenants'),
    getApplications: () => request<{ applications: any[]; pending_tenants: any[] }>('/api/platform/applications'),
    decideTenant: (tenant_id: string, decision: 'approved' | 'rejected', notes?: string) =>
      request<{ success: boolean }>('/api/platform/applications', {
        method: 'PATCH',
        body: JSON.stringify({ tenant_id, decision, notes }),
      }),
  },

  // Tenant-scoped
  tenants: {
    getEscrows: (clientId: string) =>
      request<{ escrows: any[] }>(`/api/tenants/${clientId}/escrows`),
    createEscrow: (clientId: string, data: { amount: number; description: string; payer_email: string; payer_name: string; due_date?: string }) =>
      request<{ escrow: any; share_token: string }>(`/api/tenants/${clientId}/escrows`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    getEscrow: (clientId: string, escrowId: string) =>
      request<{ escrow: any; events: any[]; share_token: string | null }>(`/api/tenants/${clientId}/escrows/${escrowId}`),
    updateEscrowStatus: (clientId: string, escrowId: string, status: string, note?: string) =>
      request<{ success: boolean }>(`/api/tenants/${clientId}/escrows/${escrowId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, note }),
      }),
    getMetrics: (clientId: string) =>
      request<{ metrics: any }>(`/api/tenants/${clientId}/metrics`),
    getMembers: (clientId: string) =>
      request<{ members: any[] }>(`/api/tenants/${clientId}/members`),
  },

  // Customer payment (no auth)
  pay: {
    getEscrow: (token: string) =>
      request<{ escrow: any }>(`/api/pay/${token}`),
    action: (token: string, action: 'fund' | 'confirm' | 'dispute', note?: string) =>
      request<{ success: boolean; new_status: string }>(`/api/pay/${token}`, {
        method: 'POST',
        body: JSON.stringify({ action, note }),
      }),
  },
};
