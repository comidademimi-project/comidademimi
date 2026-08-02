import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import fastify, { type FastifyInstance } from 'fastify';
import type { AppConfig } from './config/env.js';
import { registerHealthRoutes } from './modules/health/health.routes.js';
import { registerMetaRoutes } from './modules/meta/meta.routes.js';
import type { DatabaseClient } from './shared/db/database-client.js';

export type BuildAppOptions = {
  config: AppConfig;
  database: DatabaseClient;
};

export async function buildApp(options: BuildAppOptions): Promise<FastifyInstance> {
  const app = fastify({
    logger: options.config.NODE_ENV !== 'test'
  });

  await app.register(cors, {
    origin: true
  });

  await app.register(jwt, {
    secret: options.config.JWT_SECRET
  });

  await registerHealthRoutes(app, {
    database: options.database
  });

  await registerMetaRoutes(app);

  app.setErrorHandler((error, _request, reply) => {
    app.log.error({ error }, 'Unhandled request error.');

    return reply.status(500).send({
      error: {
        code: 'internal_server_error',
        message: 'Unexpected server error.'
      }
    });
  });

  return app;
}

