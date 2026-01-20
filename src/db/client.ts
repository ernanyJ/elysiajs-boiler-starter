import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { schema } from './schema'

const postgresDb = process.env.POSTGRES_DB
const postgresUser = process.env.POSTGRES_USER
const postgresPassword = process.env.POSTGRES_PASSWORD
const postgresHost = process.env.POSTGRES_HOST
const postgresPort = process.env.POSTGRES_PORT

if (!postgresDb || !postgresUser || !postgresPassword || !postgresHost || !postgresPort) {
    throw new Error('Missing PostgreSQL environment variables')
}   

const pool = new Pool({
    user: postgresUser,
    password: postgresPassword,
    host: postgresHost,
    port: parseInt(postgresPort),
    database: postgresDb,
})

export const db = drizzle(pool, { schema })