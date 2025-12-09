import { BaseCustomError } from "@/core/errors/custom/base-custom-error";
import { ZodCustomError } from "@/core/errors/custom/zod-custom-error";
import fastify, { 
    FastifyBaseLogger, 
    FastifyInstance, 
    RawReplyDefaultExpression, 
    RawRequestDefaultExpression, 
    RawServerDefault } from "fastify";
import {
    validatorCompiler,
    serializerCompiler,
    type ZodTypeProvider,
    jsonSchemaTransform,
    createJsonSchemaTransformObject
} from 'fastify-type-provider-zod'
import { ZodError } from "zod";

import fastifySwaggerUi, {  } from '@fastify/swagger-ui'
import fastifySwagger, { } from '@fastify/swagger'


export type FastifyTypedInstance = FastifyInstance<
RawServerDefault,
RawRequestDefaultExpression,
RawReplyDefaultExpression,
FastifyBaseLogger,
ZodTypeProvider
>

const app = fastify() as FastifyTypedInstance

app.setErrorHandler((error, request, reply) => {
  if(error instanceof BaseCustomError) {

    return reply.status(error.statusCode).send({
      message: error.message,
      description: error.description.toValue(),
      tag: error.tag,
    })
  }

  if(error instanceof ZodError) {
    const zodCustomError = new ZodCustomError(error)

    return reply.status(zodCustomError.statusCode).send({
      message: zodCustomError.message,
      description: zodCustomError.description.toValue(),
      tag: zodCustomError.tag,
    })
  }

  console.log(error)
  reply.status((error as any)?.statusCode ?? 500).send({ message: (error as any).message ?? 'Internal server error' })
})

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

const urlClear = (url: string) => {
  if(url.endsWith('/') && url !== '/') {
    return url.replace(/\/$/, '')
  }

  return url
}

app.setValidatorCompiler(validatorCompiler)
  app.setSerializerCompiler(serializerCompiler)
app.register(fastifySwagger, { 
		openapi: {
			info: {
				title: 'Sypos Workspaces API',
				version: '1.0.0',
			},
			tags: [
				{ name: 'user', description: 'User related end-points' },
				{ name: 'workspace', description: 'Workspace related end-points' },
			],
		},
		
		transform(documentObject) {
			documentObject.url = urlClear(documentObject.url)
			documentObject.route.url = urlClear(documentObject.route.url)
			
			return jsonSchemaTransform(documentObject)
		},
	})

  app.register(fastifySwaggerUi, { routePrefix: '/docs' })

export { app };