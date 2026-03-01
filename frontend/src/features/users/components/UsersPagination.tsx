import { Button } from '@/shared/ui/button'

type UsersPaginationProps = {
  page: number
  totalPages: number
  totalElements: number
  loading: boolean
  onPrev: () => Promise<void>
  onNext: () => Promise<void>
}

function UsersPagination({ page, totalPages, totalElements, loading, onPrev, onNext }: UsersPaginationProps) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        page {page + 1}/{Math.max(totalPages, 1)} | total {totalElements}
      </p>
      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={() => void onPrev()} disabled={loading || page <= 0}>
          Prev
        </Button>
        <Button type="button" variant="outline" onClick={() => void onNext()} disabled={loading || page + 1 >= totalPages}>
          Next
        </Button>
      </div>
    </div>
  )
}

export default UsersPagination
