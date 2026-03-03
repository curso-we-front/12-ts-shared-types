/**
 * Tarea 1: Tipos de usuario compartidos.
 */

export type UserRole = 'admin' | 'editor' | 'author' | 'reader'

export interface User {
  id: number
  email: string
  name: string
  role: UserRole
  createdAt: string
}

// El token JWT que devuelve la API de auth
export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: Omit<User, 'createdAt'>
}
