import { Button } from "@workspace/ui/components/button";
import { authClient } from "../lib/auth-client";

export function ButtonLogin() {
    const handleLogin = async () => {
        await authClient.signIn.social({
            provider: "github",
            callbackURL: window.location.origin,
        });
    };

    return (
        <Button onClick={handleLogin}>
            Login with GitHub
        </Button>
    );
}