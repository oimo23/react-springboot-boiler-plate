import type { FormEvent } from 'react'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'

type UsersSearchFormProps = {
  value: string
  loading: boolean
  onChange: (value: string) => void
  onSubmit: () => Promise<void>
}

function UsersSearchForm({ value, loading, onChange, onSubmit }: UsersSearchFormProps) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input placeholder="Search by name" value={value} onChange={(e) => onChange(e.target.value)} />
      <Button type="submit" disabled={loading}>Search</Button>
    </form>
  )
}

export default UsersSearchForm
