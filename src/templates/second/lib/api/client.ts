import { API_BASE_URL, apiUrl } from "./config";

export interface ApiClientOptions extends RequestInit {
  timeoutMs?: number;
  token?: string;
  idempotencyKey?: string;
}

export interface ApiResponse<T> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string | null;
  message?: string;
}

/**
 * Universal production-ready API fetcher with:
 * - Configurable timeout (AbortController)
 * - Automatic JSON and Auth headers
 * - Safe response normalization
 * - Mock mode awareness (returns MOCK_MODE_ACTIVE without error if API_BASE_URL is unset)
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
      error: "MOCK_MODE_ACTIVE",
      message: "No backend API configured. Operating in mock mode.",
    };
  }

  const {
    timeoutMs = 10000,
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

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  if (idempotencyKey) {
    headers["Idempotency-Key"] = idempotencyKey;
    headers["X-Request-Id"] = idempotencyKey;
  }

  try {
    const url = apiUrl(path);
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
      headers: {
        ...headers,
        ...(customHeaders as Record<string, string>),
      },
    });

    clearTimeout(timeoutId);

    const contentType = response.headers.get("content-type") || "";
    let parsedBody: any = null;
    if (contentType.includes("application/json")) {
      parsedBody = await response.json().catch(() => null);
    } else {
      parsedBody = await response.text().catch(() => null);
    }

    if (!response.ok) {
      const errorMessage =
        (typeof parsedBody === "object" && parsedBody !== null
          ? parsedBody.message || parsedBody.error
          : parsedBody) || `Request failed with status ${response.status}`;

      return {
        ok: false,
        status: response.status,
        data: null,
        error: errorMessage,
        message: errorMessage,
      };
    }

    // Unpack standard envelope if present: { success: true, data: ... } or return raw
    const responseData =
      parsedBody && typeof parsedBody === "object" && "data" in parsedBody && parsedBody.success !== undefined
        ? parsedBody.data
        : parsedBody;

    return {
      ok: true,
      status: response.status,
      data: responseData as T,
      error: null,
      message: parsedBody?.message,
    };
  } catch (err: any) {
    clearTimeout(timeoutId);
    const isTimeout = err.name === "AbortError";
    const errorMessage = isTimeout
      ? `Request to ${path} timed out after ${timeoutMs}ms`
      : err.message || "Network request failed";

    return {
      ok: false,
      status: isTimeout ? 408 : 503,
      data: null,
      error: errorMessage,
      message: errorMessage,
    };
  }
}
