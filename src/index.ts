import { Elysia } from "elysia";
import { openapi } from '@elysiajs/openapi'
import { cors } from '@elysiajs/cors'
import { users } from './modules/users'
import { errorPlugin } from '@/shared/error-handler'
import { AppError } from '@/shared/appError'

const app = new Elysia()
  .onError(({ error, set }) => {
    if (error instanceof AppError) {
      set.status = error.status || 500
      return {
        error: error.name,
        message: error.message,
        code: error.code,
      }
    }
    set.status = 500
    return {
      error: 'Internal Server Error',
      message: 'An unexpected error occurred',
      code: 'INTERNAL_SERVER_ERROR',
    }
  })
  .use(openapi())
  .use(cors({
    credentials: true,
    origin: '*',
  }))
  .use(errorPlugin)

  .use(users)
  .listen(3000);

console.log(
  `🦊 Onboarding API is running at ${app.server?.hostname}:${app.server?.port}`
)
