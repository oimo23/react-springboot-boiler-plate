import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import LoginForm from '@/features/auth/components/LoginForm'
import { useLoginMutation } from '@/features/auth/hooks/useLoginMutation'
import { getApiBaseUrl } from '@/shared/lib/env'

function LoginPage() {
  const [error, setError] = useState('')
  const loginMutation = useLoginMutation()
  const navigate = useNavigate()

  const onSubmit = async (params: { username: string; password: string }) => {
    setError('')
    try {
      await loginMutation.mutateAsync(params)
      navigate('/users')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed')
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>nosis login</CardTitle>
          <CardDescription>Spring Security (Basic Auth)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <LoginForm loading={loginMutation.isPending} error={error} onSubmit={onSubmit} />
          <p className="text-muted-foreground text-xs">
            API Base URL: <code>{getApiBaseUrl()}</code>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}

export default LoginPage
