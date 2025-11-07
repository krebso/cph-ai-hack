import { defineConfig } from 'drizzle-kit'
import { envs } from './envs'

export default defineConfig({
  schema: './src/database/models/*',
  dialect: 'postgresql',
  out: './migrations',
  dbCredentials: {
    user: envs.database.USER,
    password: envs.database.PASSWORD,
    host: envs.database.HOST,
    port: envs.database.PORT,
    database: envs.database.DATABASE_NAME,
    ssl: false,
  },
})
