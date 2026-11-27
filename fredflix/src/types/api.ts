export interface AppError {
  message: string;
  status?: number;
  code?: string;
  details?: string;
}

export function isAppError(value: unknown): value is AppError {
  if (!value || typeof value !== 'object') {
    return false;
  }

  return 'message' in value;
}
