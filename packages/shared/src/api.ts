import { PaginationMeta } from './article'

/**
 * Tipos de respuesta de la API.
 * Tanto el backend (al construir respuestas) como
 * el frontend (al tipear el fetch) usan estos tipos.
 */

export interface ApiSuccess<T> {
  data: T
  meta?: PaginationMeta
}

export interface ApiError {
  error: string
  fields?: Record<string, string>
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError

// Type guard para distinguir éxito de error:
export function isApiError(response: ApiResponse<unknown>): response is ApiError {
  return 'error' in response
}
