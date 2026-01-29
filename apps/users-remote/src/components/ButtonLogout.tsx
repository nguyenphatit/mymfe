import { authClient } from "../lib/auth-client";
import { Button } from "@workspace/ui/components/button";

export function ButtonLogout() {
    const handleLogout = async () => {
        await authClient.signOut();
    };

    return (
        <Button onClick={handleLogout}>
            Logout
        </Button>
    );
}