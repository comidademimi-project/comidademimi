import { buildApp } from './app.js';
import { loadConfig } from './config/env.js';
import { createPostgresClient } from './shared/db/postgres-client.js';

const config = loadConfig();
const database = createPostgresClient(config.DATABASE_URL);
const app = await buildApp({ config, database });

const close = async () => {
  await app.close();
  await database.close();
};

process.on('SIGINT', () => {
  void close().finally(() => process.exit(0));
});

process.on('SIGTERM', () => {
  void close().finally(() => process.exit(0));
});

await app.listen({
  host: config.HOST,
  port: config.PORT
});

