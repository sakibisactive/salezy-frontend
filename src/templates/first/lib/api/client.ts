import { API_BASE_URL, MOCK_LATENCY_MS } from "@/templates/first/lib/constants";

export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function resolveMock<TData>(data: TData): Promise<TData> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), MOCK_LATENCY_MS);
  });
}

export async function apiFetch<TData>(
  path: string,
  init?: RequestInit,
): Promise<TData> {
  const response = await fetch(apiUrl(path), {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });

  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`);
  }

  return (await response.json()) as TData;
}
