import { betterAuth } from "better-auth";

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        },
    },
    trustedOrigins: [
        process.env.VITE_APP_URL!, // Assuming this is set in the environment where this runs
    ],
    advanced: {
        crossSubDomainCookies: {
            enabled: true,
            domain: ".localhost", // This might need to be configurable
        }
    }
})

export type Auth = typeof auth;
