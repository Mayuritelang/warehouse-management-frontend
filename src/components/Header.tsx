
import type { User } from '../types/warehouse'

interface HeaderProps {
  user: User
  onLogout: () => void
}

function Header({ user, onLogout }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 px-6 py-5 text-white">
      <div>
        <h1 className="text-xl font-bold">📦 WarehouseMS</h1>
        <p className="mt-1 text-sm text-slate-300">
          Warehouse Management Dashboard
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-semibold">{user.username}</p>
          <p className="text-sm text-blue-300">{user.role}</p>
        </div>

        <button
          onClick={onLogout}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

export default Header
