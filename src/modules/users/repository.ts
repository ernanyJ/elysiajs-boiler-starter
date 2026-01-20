import { db } from '@/db/client'
import { users } from '@/db/schema'
import { UserModel } from './model'
import { eq } from 'drizzle-orm'
import { v4 as uuidv4 } from 'uuid'

export namespace UserRepository {
    export const create = async (body: UserModel.CreateBody): Promise<UserModel.Schema> => {
        const [user] = await db.insert(users).values({ ...body, id: uuidv4() }).returning()
        if (!user) {
            throw new Error('Failed to create user')
        }
        return UserModel.schema.parse(user)
    }

    export const update = async (id: string, body: UserModel.UpdateBody): Promise<UserModel.Schema> => {
        const [user] = await db.update(users).set(body).where(eq(users.id, id)).returning()
        if (!user) {
            throw new Error('Failed to update user')
        }
        return UserModel.schema.parse(user)
    }

    export const get = async (id: string): Promise<UserModel.Schema> => {
        const [user] = await db.select().from(users).where(eq(users.id, id))
        if (!user) {
            throw new Error('User not found')
        }
        return UserModel.schema.parse(user)
    }

    export const remove = async (id: string): Promise<number> => {
        const result = await db.delete(users).where(eq(users.id, id))
        if (result.rowCount === 0) {
            throw new Error('Failed to delete user')
        }
        return result.rowCount ?? 0
    }

    export const list = async (): Promise<UserModel.Schema[]> => {
        const usersList = await db.select().from(users).orderBy(users.createdAt)
        return usersList.map(user => UserModel.schema.parse(user))
    }

    export const findByEmail = async (email: string): Promise<UserModel.Schema | null> => {
        const [user] = await db.select().from(users).where(eq(users.email, email))
        return user ? UserModel.schema.parse(user) : null
    }
}   