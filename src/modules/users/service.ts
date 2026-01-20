import { UserRepository } from './repository'
import { UserModel } from './model'
import { AppError } from '@/shared/appError'

export namespace UserService {
    export const create = async (body: UserModel.CreateBody): Promise<UserModel.Schema> => {
        const existingUser = await UserRepository.findByEmail(body.email)
        if (existingUser) {
            throw new Error('Email already exists')
        }
        return await UserRepository.create(body)
    }

    export const update = async (id: string, body: UserModel.UpdateBody): Promise<UserModel.Schema> => {
        const user = await UserRepository.get(id)
        if (!user) {
            throw new AppError('User not found', 404, 'USER_NOT_FOUND')
        }
        return await UserRepository.update(id, body)
    }

    export const get = async (id: string): Promise<UserModel.Schema> => {
        const user = await UserRepository.get(id)
        if (!user) {
            throw new AppError('User not found', 404, 'USER_NOT_FOUND')
        }
        return user
    }

    export const remove = async (id: string): Promise<number> => {
        const user = await UserRepository.get(id)
        if (!user) {
            throw new Error('User not found')
        }
        return await UserRepository.remove(id)
    }

    export const list = async (): Promise<UserModel.Schema[]> => {
        return await UserRepository.list()
    }
}