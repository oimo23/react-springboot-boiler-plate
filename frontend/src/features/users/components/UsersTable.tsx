import type { UserSummary } from '@/shared/types/api'

type UsersTableProps = {
  items: UserSummary[]
}

function UsersTable({ items }: UsersTableProps) {
  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            <th className="px-3 py-2 text-left">ID</th>
            <th className="px-3 py-2 text-left">Name</th>
            <th className="px-3 py-2 text-left">Username</th>
            <th className="px-3 py-2 text-left">Role</th>
            <th className="px-3 py-2 text-left">Enabled</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-t">
              <td className="px-3 py-2">{item.id}</td>
              <td className="px-3 py-2">{item.name}</td>
              <td className="px-3 py-2">{item.username}</td>
              <td className="px-3 py-2">{item.role}</td>
              <td className="px-3 py-2">{item.enabled ? 'true' : 'false'}</td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td className="px-3 py-3 text-center text-muted-foreground" colSpan={5}>
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default UsersTable
