/**
 * Universal HTTP bridge shared by every template.
 *
 * Contract: the UI never knows whether data came from a live backend or from
 * `lib/mock/`. Connecting a real database means setting NEXT_PUBLIC_API_BASE_URL
 * — no component, page, or store changes.
 */

const rawUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? "";

/**
 * Treat obviously-unreachable placeholder hosts as "unset" so the app runs on
 * mock data instead of burning a 10s timeout on a DNS failure per request.
 */
const isPlaceholder =
  !rawUrl ||
  rawUrl === "https://" ||
  rawUrl === "http://" ||
  /(^|\.)example\.(com|org|net)/.test(rawUrl) ||
  rawUrl.includes("api.salezy.com");

export const API_BASE_URL = isPlaceholder ? "" : rawUrl;

/** True while the app is serving mock data because no backend is configured. */
export const IS_MOCK_MODE = API_BASE_URL === "";

/** Sentinel returned by `apiClient` when no backend is configured. */
export const MOCK_MODE_ERROR = "MOCK_MODE_ACTIVE";

export function apiUrl(path: string): string {
  const suffix = path.startsWith("/") ? path : `/${path}`;
  if (!API_BASE_URL) return suffix;
  return `${API_BASE_URL.replace(/\/$/, "")}${suffix}`;
}

/** Next.js fetch caching options, typed so callers don't need `as any`. */
export interface NextFetchOptions {
  revalidate?: number | false;
  tags?: string[];
}

export interface ApiClientOptions extends Omit<RequestInit, "cache"> {
  timeoutMs?: number;
  token?: string;
  idempotencyKey?: string;
  cache?: RequestCache;
  next?: NextFetchOptions;
}

export interface ApiResponse<T> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string | null;
  message?: string;
}

interface ErrorEnvelope {
  message?: unknown;
  error?: unknown;
}

interface DataEnvelope {
  success?: unknown;
  data?: unknown;
  message?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/**
 * Low-level fetch with timeout, auth, idempotency and envelope unwrapping.
 * Never throws — failures are returned as `{ ok: false, error }`.
 */
export async function apiClient<T>(
  path: string,
  options: ApiClientOptions = {}
): Promise<ApiResponse<T>> {
  if (!API_BASE_URL) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: MOCK_MODE_ERROR,
      message: "No backend API configured. Operating in mock mode.",
    };
  }

  const {
    timeoutMs = 10_000,
    token,
    idempotencyKey,
    headers: customHeaders,
    ...fetchOptions
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (token) headers.Authorization = `Bearer ${token}`;
  if (idempotencyKey) {
    headers["Idempotency-Key"] = idempotencyKey;
    headers["X-Request-Id"] = idempotencyKey;
  }

  try {
    const response = await fetch(apiUrl(path), {
      ...fetchOptions,
      signal: controller.signal,
      headers: { ...headers, ...(customHeaders as Record<string, string> | undefined) },
    } as RequestInit);

    clearTimeout(timeoutId);

    const contentType = response.headers.get("content-type") ?? "";
    const body: unknown = contentType.includes("application/json")
      ? await response.json().catch(() => null)
      : await response.text().catch(() => null);

    if (!response.ok) {
      const envelope = isRecord(body) ? (body as ErrorEnvelope) : null;
      const message =
        (typeof envelope?.message === "string" && envelope.message) ||
        (typeof envelope?.error === "string" && envelope.error) ||
        (typeof body === "string" && body) ||
        `Request failed with status ${response.status}`;

      return { ok: false, status: response.status, data: null, error: message, message };
    }

    // Unwrap `{ success, data }` envelopes; pass raw payloads straight through.
    const envelope = isRecord(body) ? (body as DataEnvelope) : null;
    const payload =
      envelope && "data" in envelope && envelope.success !== undefined ? envelope.data : body;

    return {
      ok: true,
      status: response.status,
      data: payload as T,
      error: null,
      message: typeof envelope?.message === "string" ? envelope.message : undefined,
    };
  } catch (err: unknown) {
    clearTimeout(timeoutId);
    const isTimeout = err instanceof Error && err.name === "AbortError";
    const message = isTimeout
      ? `Request to ${path} timed out after ${timeoutMs}ms`
      : err instanceof Error
        ? err.message
        : "Network request failed";

    return { ok: false, status: isTimeout ? 408 : 503, data: null, error: message, message };
  }
}
