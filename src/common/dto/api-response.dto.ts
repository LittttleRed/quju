export interface ApiSuccessResponse<T> {
  success: true;
  code: string;
  message: string;
  data: T;
  timestamp: string;
  requestId: string;
}

export interface ApiErrorResponse {
  success: false;
  code: string;
  message: string;
  details?: unknown;
  timestamp: string;
  requestId: string;
  path: string;
}
