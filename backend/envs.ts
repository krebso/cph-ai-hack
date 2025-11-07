import {
  getNumberFromEnvParser,
  getStringEnumFromEnvParser,
  getStringFromEnvParser,
  validateConfig,
} from 'typed-env-parser'

const environments = ['production', 'development', 'preview', 'stage'] as const

export const envs = validateConfig({
  PORT: getNumberFromEnvParser('PORT'),
  NODE_ENV: getStringEnumFromEnvParser('NODE_ENV', environments),
  database: {
    PORT: getNumberFromEnvParser('DB_PORT'),
    HOST: getStringFromEnvParser('DB_HOST'),
    USER: getStringFromEnvParser('DB_USER'),
    PASSWORD: getStringFromEnvParser('DB_PASSWORD'),
    DATABASE_NAME: getStringFromEnvParser('DB_DATABASE_NAME'),
  },
})
