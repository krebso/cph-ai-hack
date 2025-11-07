import type { FastifyPluginCallback } from 'fastify'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { z } from 'zod'

export const helloWorld: FastifyPluginCallback = (app, _, done) => {
    app.withTypeProvider<ZodTypeProvider>().route({
        method: 'GET',
        url: '/hello',
        schema: {
            description: 'Says hello world back to you.',
            response: {
                200: z.object({
                    hello: z.string(),
                }),
            },
        },
        handler: async (_, res) => {
            res.status(200).send({
                hello: 'Hello world',
            })
        },
    })

    done()
}
