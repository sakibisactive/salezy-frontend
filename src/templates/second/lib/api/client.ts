/**
 * Template-scoped re-export of the shared API client.
 * The single implementation lives in `@/lib/api/http`.
 */
export { apiClient, apiUrl, API_BASE_URL, IS_MOCK_MODE, MOCK_MODE_ERROR } from "@/lib/api/http";
export type { ApiClientOptions, ApiResponse } from "@/lib/api/http";
