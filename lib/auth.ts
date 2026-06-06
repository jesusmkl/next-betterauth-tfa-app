import { betterAuth } from 'better-auth';
import { twoFactor } from 'better-auth/plugins';

// instalar
// npm install pg
// npm install -D @types/pg
import { Pool } from 'pg';
import { sendVerificationEmail } from './send-verification-email';

export const auth = betterAuth({
  // Two Factor Authentication
  plugins: [twoFactor()],

  database: new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: true,
  }),
  // Email Providers
  emailAndPassword: {
    enabled: true,
    // requireEmailVerification: false, // ! al inicio false (para facilitar)
    requireEmailVerification: true,
  },

  emailVerification: {
    sendOnSignIn: true,
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url, token }) => {
      console.log('sendVerificationEmail', { user, url, token });
      await sendVerificationEmail({ user, url, token });
    },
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
