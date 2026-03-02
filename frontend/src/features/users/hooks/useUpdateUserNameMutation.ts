import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateUserName } from '@/features/users/api/updateUserName'

export function useUpdateUserNameMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateUserName,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}
