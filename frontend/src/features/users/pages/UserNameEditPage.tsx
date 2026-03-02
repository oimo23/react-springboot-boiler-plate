import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { clearAuth } from '@/features/auth/logic/authStore'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useUpdateUserNameMutation } from '@/features/users/hooks/useUpdateUserNameMutation'
import { updateUserNameSchema } from '@/features/users/logic/updateUserNameSchema'
import { resolveHttpErrorDetails, resolveHttpErrorMessage } from '@/shared/lib/http'

function UserNameEditPage() {
  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const navigate = useNavigate()
  const { token } = useAuth()
  const updateMutation = useUpdateUserNameMutation()

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const parse = updateUserNameSchema.safeParse({ id, name })
    if (!parse.success) {
      const message = parse.error.issues[0]?.message ?? 'Invalid input'
      toast.error(message)
      return
    }

    if (!token) {
      toast.error('Not authenticated')
      navigate('/login')
      return
    }

    try {
      const payload = parse.data
      const updated = await updateMutation.mutateAsync({
        id: Number(payload.id),
        name: payload.name,
        basicAuth: token,
      })
      toast.success(`Updated user ${updated.id}: ${updated.name}`)
      setName('')
    } catch (error) {
      const message = resolveHttpErrorMessage(error)
      const details = resolveHttpErrorDetails(error)
      toast.error(details.length > 0 ? `${message} (${details.join(', ')})` : message)
    }
  }

  const onLogout = () => {
    clearAuth()
    navigate('/login')
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-xl px-4 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle>users/name-edit</CardTitle>
              <CardDescription>Update user display name</CardDescription>
            </div>
            <Button variant="outline" onClick={onLogout}>
              Logout
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2">
              <Label htmlFor="user-id">User ID</Label>
              <Input
                id="user-id"
                inputMode="numeric"
                placeholder="e.g. 6"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-name">New Name</Label>
              <Input
                id="user-name"
                placeholder="e.g. 山田 太郎"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? 'Saving...' : 'Update Name'}
              </Button>
              <Button type="button" variant="secondary" onClick={() => navigate('/users')}>
                Back to Users
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}

export default UserNameEditPage
