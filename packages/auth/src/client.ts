import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
    // baseURL can be hardcoded or environment variable. 
    // Since this is client code, it usually needs NEXT_PUBLIC_ or VITE_ prefix if using env vars directly,
    // or passed as argument. For now I keep hardcoded http://localhost:3024 as seen in users-remote
    // but typically this should be uniform.
    baseURL: "http://localhost:3024",
    fetchOptions: {
        credentials: "include"
    }
})

export const { signIn, signUp, useSession } = createAuthClient({
    baseURL: "http://localhost:3024",
    fetchOptions: {
        credentials: "include"
    }
})
