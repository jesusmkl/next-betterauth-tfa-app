import { betterAuth } from 'better-auth';

// instalar
// npm install pg
// npm install -D @types/pg
import { Pool } from 'pg';

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: true,
  }),
});
