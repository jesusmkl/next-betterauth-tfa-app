import { betterAuth } from "better-auth";
import { twoFactor } from "better-auth/plugins";
import { Pool } from "pg";

export const auth = betterAuth({
  //...
  plugins:[
    twoFactor()
  ],
  //DATABASE
  database: new Pool({
        // connection options
        connectionString: process.env.DATABASE_URL,
        ssl: true,
    }),
  //EMAIL PROVIDER
   emailAndPassword: { 
    enabled: true,
    requireEmailVerification: true,
  }, 
  emailVerification:{
    sendOnSignIn: true,
    sendOnSignUp:true,
    autoSignInAfterVerification:true,
    sendVerificationEmail: async({user,url,token})=>{
        console.log("verification EMAIL",{user,url,token});
        
    },
  },
  socialProviders: { 
    github: { 
      clientId: process.env.GITHUB_CLIENT_ID as string, 
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
    }, 
    google: { 
      clientId: process.env.GOOGLE_CLIENT_ID as string, 
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
    }, 
  },
  //
});