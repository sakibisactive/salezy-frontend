export interface ApiResponse<TData> {
  data: TData;
  message: string;
  success: boolean;
}

export interface ApiListResponse<TItem> extends ApiResponse<TItem[]> {
  total: number;
}
