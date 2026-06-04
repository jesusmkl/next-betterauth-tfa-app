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
  // Email Providers
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  // Social Providers
  socialProviders: {
    google: {
      // Redirect URL: http://localhost:3000/api/auth/callback/google
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    github: {
      // Redirect URL:
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
});
