import type { FastifyInstance } from 'fastify';

const modules = [
  'catalog',
  'menus',
  'reservations',
  'sales-points',
  'partner-requests',
  'production',
  'distribution',
  'identity',
  'audit'
] as const;

export async function registerMetaRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/v1/meta/modules', async () => ({
    modules
  }));
}

