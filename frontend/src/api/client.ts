const API = '/api';

async function request(path: string, options: RequestInit = {}): Promise<any> {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
    register: (email: string, password: string, name: string) =>
      request('/auth/register', { method: 'POST', body: JSON.stringify({ email, password, name }) }),
  },
  study: {
    process: (content: string, mode: string, level: string) =>
      request('/study/process', { method: 'POST', body: JSON.stringify({ content, mode, level }) }),
    sessions: () => request('/study/sessions'),
    session: (id: string) => request(`/study/sessions/${id}`),
    delete: (id: string) => request(`/study/sessions/${id}`, { method: 'DELETE' }),
  },
};
