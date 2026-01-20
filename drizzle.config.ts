import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const postgresDb = process.env.POSTGRES_DB
const postgresUser = process.env.POSTGRES_USER
const postgresPassword = process.env.POSTGRES_PASSWORD
const postgresHost = process.env.POSTGRES_HOST
const postgresPort = process.env.POSTGRES_PORT

if (!postgresDb || !postgresUser || !postgresPassword || !postgresHost || !postgresPort) {
    throw new Error('Missing PostgreSQL environment variables')
}

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: `postgresql://${postgresUser}:${postgresPassword}@${postgresHost}:${postgresPort}/${postgresDb}`,
  },
});
