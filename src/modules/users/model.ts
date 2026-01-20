import { t } from 'elysia'

export namespace UserModel {
    export const createBody = t.Object({
        firstName: t.String(),
        lastName: t.String(),
        email: t.String({ format: 'email' }),
        password: t.String(),
    })

    export type CreateBody = typeof createBody.static

    export const updateBody = t.Partial(createBody)
    export type UpdateBody = typeof updateBody.static

    export const schema = t.Object({
        id: t.String(),
        firstName: t.String(),
        lastName: t.String(),
        email: t.String({ format: 'email' }),
        createdAt: t.String(),
        updatedAt: t.String(),
    })
    export type Schema = typeof schema.static
}