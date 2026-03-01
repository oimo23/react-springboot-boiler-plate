import { useMutation } from '@tanstack/react-query'
import { fetchMe } from '@/features/auth/api/fetchMe'
import { setAuth } from '@/features/auth/logic/auth-store'

export function useLoginMutation() {
  return useMutation({
    mutationFn: async (params: { username: string; password: string }) => {
      const token = btoa(`${params.username}:${params.password}`)
      const me = await fetchMe(token)
      setAuth(token)
      return me
    },
  })
}
