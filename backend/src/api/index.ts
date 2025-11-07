import type { FastifyPluginCallback } from 'fastify'
import { helloWorld } from './endpoints/hello'

export const router: FastifyPluginCallback = (app, _, done) => {
  app.register(helloWorld)

  done()
}
