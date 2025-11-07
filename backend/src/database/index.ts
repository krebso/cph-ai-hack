import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { envs } from '../../envs'

const pool = new Pool({
  connectionString: `postgresql://${envs.database.USER}:${envs.database.PASSWORD}@${envs.database.HOST}:${envs.database.PORT}/${envs.database.DATABASE_NAME}`,
})

export type DbClient = typeof db

export type ReadonlyDbClient = Pick<typeof db, 'select'>

export const db = drizzle(pool, {
  schema: {
  },
})
