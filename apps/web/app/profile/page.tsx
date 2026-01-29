import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export default async function ProfilePage() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if (!session?.user) {
        return <div>Unauthorized</div>
    }

    return <div>Profile {session.user.name}</div>
}