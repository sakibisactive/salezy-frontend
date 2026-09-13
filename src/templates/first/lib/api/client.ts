/**
 * Template-scoped re-export of the shared API bridge.
 *
 * Kept so existing imports keep working while every module in this template
 * uses the same backend-first + mock-fallback pipeline as `second`.
 */
export { apiUrl, apiClient, API_BASE_URL, IS_MOCK_MODE } from "@/lib/api/http";
export { resource, resourceList, mutation } from "@/lib/api/resource";
export type { ApiResponse } from "@/lib/api/http";
export type { MutationResult } from "@/lib/api/resource";
