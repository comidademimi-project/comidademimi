import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../../shared/db/database-client.js';

type HealthRoutesOptions = {
  database: DatabaseClient;
};

export async function registerHealthRoutes(
  app: FastifyInstance,
  options: HealthRoutesOptions
): Promise<void> {
  app.get('/health', async (_request, reply) => {
    try {
      await options.database.query('select 1 as ok');

      return {
        status: 'ok',
        database: 'ok'
      };
    } catch (error) {
      app.log.error({ error }, 'Health check failed.');

      return reply.status(503).send({
        status: 'unavailable',
        database: 'unavailable'
      });
    }
  });
}

