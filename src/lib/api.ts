const API_BASE = "/api";

export interface User {
  id: number;
  username: string;
  email: string;
  name: string;
  created_at: string;
}

export interface CreateUserPayload {
  username: string;
  email: string;
  password: string;
  name: string;
}

export async function fetchUsers(): Promise<User[]> {
  const res = await fetch(`${API_BASE}/users`);
  if (!res.ok) throw new Error(`Failed to fetch users: ${res.statusText}`);
  return res.json();
}

export async function createUser(payload: CreateUserPayload): Promise<User> {
  const res = await fetch(`${API_BASE}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Failed to create user");
  }
  return res.json();
}

export interface HealthStatus {
  status: "healthy" | "unhealthy";
  db_connected: boolean;
}

export async function checkDbConnection(): Promise<HealthStatus> {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw new Error(`Health check failed: ${res.statusText}`);
  return res.json();
}
