import 'reflect-metadata'
import 'dotenv/config'
import fastifySwagger from '@fastify/swagger'
import fastifySwaggerUI from '@fastify/swagger-ui'
import fastify from 'fastify'
import {
  hasZodFastifySchemaValidationErrors,
  isResponseSerializationError,
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { envs } from '../envs'
import { router } from './api'

const app = fastify()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Backend',
      description: 'Backend service for SoraSays',
      version: '1.0.0',
    },
    servers: [],
  },
  transform: jsonSchemaTransform,
})
app.register(fastifySwaggerUI, {
  routePrefix: '/docs',
})

app.setErrorHandler((err, req, reply) => {
  if (hasZodFastifySchemaValidationErrors(err)) {
    return reply.status(400).send({
      error: 'Validation Error',
      message: "Request doesn't match the schema",
      details: {
        issues: err.validation,
        method: req.method,
        url: req.url,
      },
    })
  }

  if (isResponseSerializationError(err)) {
    return reply.status(500).send({
      error: 'Internal Server Error',
      message: "Response doesn't match the schema",
      details: {
        issues: err.cause.issues,
        method: err.method,
        url: err.url,
      },
    })
  }

  if (envs.NODE_ENV === 'development') {
    console.error(err)
  }

  return reply.status(500).send({
    error: 'Internal Server Error',
    message: 'Unknown error',
  })
})

app.register(router)

async function run() {
  await app.ready()

  await app.listen({
    port: envs.PORT,
    host: '0.0.0.0',
  })

  console.info(`
    ----------------------------------------
    Server started at http://localhost:${envs.PORT}
    Environment: ${envs.NODE_ENV}
    ----------------------------------------
  `)
}

run()
