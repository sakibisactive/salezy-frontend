import {
  apiClient,
  IS_MOCK_MODE,
  MOCK_MODE_ERROR,
  type ApiClientOptions,
  type NextFetchOptions,
} from "@/lib/api/http";

const MOCK_LATENCY_MS = Number(process.env.NEXT_PUBLIC_MOCK_LATENCY_MS ?? 0);

type Fallback<T> = T | (() => T | Promise<T>);

async function resolveFallback<T>(fallback: Fallback<T>): Promise<T> {
  const value =
    typeof fallback === "function" ? await (fallback as () => T | Promise<T>)() : fallback;

  if (MOCK_LATENCY_MS > 0) {
    await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  }
  return value;
}

export interface ResourceOptions<TRaw, TData> extends Omit<ApiClientOptions, "method" | "body"> {
  next?: NextFetchOptions;
  select?: (raw: TRaw) => TData;
  validate?: (data: TData) => boolean;
}

export async function resource<TData, TRaw = TData>(
  path: string,
  fallback: Fallback<TData>,
  options: ResourceOptions<TRaw, TData> = {}
): Promise<TData> {
  if (IS_MOCK_MODE) return resolveFallback(fallback);

  const { select, validate, next = { revalidate: 60 }, ...rest } = options;

  const res = await apiClient<TRaw>(path, { ...rest, next });

  if (res.ok && res.data !== null && res.data !== undefined) {
    const mapped = select ? select(res.data) : (res.data as unknown as TData);
    if (!validate || validate(mapped)) return mapped;
  }

  return resolveFallback(fallback);
}

export async function resourceList<TData, TRaw = TData>(
  path: string,
  fallback: Fallback<TData[]>,
  options: ResourceOptions<TRaw[], TData[]> = {}
): Promise<TData[]> {
  return resource<TData[], TRaw[]>(path, fallback, {
    validate: (data) => Array.isArray(data),
    ...options,
  });
}

export interface MutationResult<TData> {
  success: boolean;
  data: TData | null;
  message?: string;
  simulated: boolean;
}

export interface MutationOptions<TData> extends Omit<ApiClientOptions, "body"> {
  method?: "POST" | "PUT" | "PATCH" | "DELETE";
  simulate?: Fallback<TData>;
  simulateLatencyMs?: number;
}

export async function mutation<TData, TBody = unknown>(
  path: string,
  body?: TBody,
  options: MutationOptions<TData> = {}
): Promise<MutationResult<TData>> {
  const {
    method = "POST",
    simulate,
    simulateLatencyMs = 450,
    ...rest
  } = options;

  const res = await apiClient<TData>(path, {
    ...rest,
    method,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (res.error !== MOCK_MODE_ERROR) {
    return {
      success: res.ok,
      data: res.data,
      message: res.message ?? res.error ?? undefined,
      simulated: false,
    };
  }

  if (simulate === undefined) {
    return { success: true, data: null, simulated: true };
  }

  if (simulateLatencyMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, simulateLatencyMs));
  }

  const simulated =
    typeof simulate === "function" ? await (simulate as () => TData | Promise<TData>)() : simulate;

  return { success: true, data: simulated, simulated: true };
}
