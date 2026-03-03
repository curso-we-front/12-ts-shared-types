/**
 * Tarea 1: Tipos del dominio compartidos entre backend y frontend.
 * Este fichero es la ÚNICA fuente de verdad para los tipos de Article.
 */

export interface Article {
  id: number
  title: string
  slug: string
  content: string
  author: string
  published: boolean
  tags: string[]
  createdAt: string // string en la API (JSON no tiene Date)
}

// TODO: define usando Omit y Partial
export type CreateArticleInput = Omit<Article, 'id' | 'slug' | 'createdAt'>
export type UpdateArticleInput = Partial<CreateArticleInput>

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}
