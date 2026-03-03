# 12 — Tipos Compartidos entre Frontend y Backend

## Objetivo

Crear un paquete de tipos compartidos que tanto el backend (Express) como el frontend (React) importen. Si cambias la API, el compilador te avisa en el cliente.

## Contexto

Este es el superpoder de TypeScript fullstack. Sin tipos compartidos, tienes que sincronizar manualmente los tipos del backend y frontend. Con ellos, el compilador lo hace por ti.

## Estructura del monorepo ligero

```
12-ts-shared-types/
├── packages/
│   ├── shared/          ← paquete de tipos compartidos
│   │   ├── src/
│   │   │   ├── article.ts
│   │   │   ├── user.ts
│   │   │   └── api.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── backend/         ← Express API
│   │   ├── src/
│   │   ├── package.json ← depende de @blog/shared
│   │   └── tsconfig.json
│   └── frontend/        ← React app
│       ├── src/
│       ├── package.json ← depende de @blog/shared
│       └── tsconfig.json
├── package.json         ← workspaces
└── tsconfig.base.json
```

## Tareas

### Tarea 1 — Paquete shared (`packages/shared/src/`)
Define aquí todos los tipos que comparten frontend y backend:
```ts
// article.ts
export interface Article { ... }
export type CreateArticleInput = ...
export type UpdateArticleInput = ...

// api.ts — tipos de respuesta de la API
export interface ApiSuccess<T> { data: T; meta?: PaginationMeta }
export interface ApiError { error: string; fields?: Record<string, string> }
export type ApiResponse<T> = ApiSuccess<T> | ApiError

// user.ts
export interface User { ... }
export type UserRole = 'admin' | 'editor' | 'author' | 'reader'
```

### Tarea 2 — Configurar workspaces
En el `package.json` raíz:
```json
{
  "workspaces": ["packages/*"]
}
```
En `packages/backend/package.json`:
```json
{ "dependencies": { "@blog/shared": "*" } }
```

### Tarea 3 — Usar los tipos en el backend
```ts
// packages/backend/src/routes/articles.ts
import { Article, CreateArticleInput, ApiResponse } from '@blog/shared'

router.get('/articles', async (req, res) => {
  const articles: Article[] = await service.getAll()
  const response: ApiResponse<Article[]> = { data: articles }
  res.json(response)
})
```

### Tarea 4 — Usar los tipos en el frontend
```ts
// packages/frontend/src/api/articles.ts
import { Article, ApiResponse } from '@blog/shared'

export const getArticles = () => http.get<ApiResponse<Article[]>>('/articles')
```

### Tarea 5 — Prueba el contrato
Cambia el tipo `Article` en shared (añade un campo obligatorio).  
Verifica que el compilador da error **tanto en backend como en frontend**.

## Criterios de evaluación

- [ ] Los tipos están definidos en un solo lugar (`packages/shared`)
- [ ] Backend y frontend los importan con `@blog/shared`
- [ ] Cambiar un tipo en shared propaga errores a ambos lados
- [ ] `npm run typecheck` desde la raíz comprueba los tres paquetes
