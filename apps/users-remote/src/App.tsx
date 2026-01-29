import { useState } from 'react'
import { Button } from '@workspace/ui/components/button'
import { authClient } from './lib/auth-client'
import { ButtonLogin } from './components/ButtonLogin'
import { ButtonLogout } from './components/ButtonLogout'

function App() {
  const [count, setCount] = useState(0)
  const { data: session } = authClient.useSession()

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-2xl font-bold">Users Remote</h1>
      <ButtonLogin />
      <ButtonLogout />
      <div>Hello, {session?.user?.name}</div>
      <div className="flex flex-col items-center gap-4">
        <Button onClick={() => setCount((c) => c + 1)}>
          count is {count}
        </Button>
        <p className="text-muted-foreground text-sm">
          Edit <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">src/App.tsx</code> and save to test HMR
        </p>
      </div>
    </div>
  )
}

export default App
