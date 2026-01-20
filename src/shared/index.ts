import { t } from 'elysia'

export const idParam = t.Object({
    id: t.String(),
})

export type IdParam = typeof idParam.static