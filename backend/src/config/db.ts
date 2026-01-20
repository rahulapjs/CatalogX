import { Pool } from 'pg';
import { env } from './env';

export const db = new Pool({
    connectionString: env.DATABASE_URL,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

db.on('connect', () => {
    console.log('PostgreSQL connected');
});
