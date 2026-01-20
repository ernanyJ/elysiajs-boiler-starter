import { Elysia, t } from 'elysia'
import { UserService } from './service'
import { UserModel } from './model'
import { idParam, IdParam } from '@/shared'
import { AppError } from '@/shared/appError'

export const users = new Elysia({ prefix: '/users' })
    .post('/', ({ body }) => UserService.create(body), {
        body: UserModel.createBody,
    })
    .put('/:id', ({ params, body }) => UserService.update(params.id, body), {
        params: idParam,
        body: UserModel.updateBody,
    })
    .get('/:id', ({ params }) => UserService.get(params.id), {
        params: idParam,
    })
    .delete('/:id', ({ params }) => UserService.remove(params.id), {
        params: idParam,
    })
    .get('/', () => UserService.list())