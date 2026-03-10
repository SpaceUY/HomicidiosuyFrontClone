import { Link, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAuthStore } from '@/common/store/authStore'
import { Button } from '@/components/ui/button'

export function AdminHeader() {
  const navigate = useNavigate()
  const email = useAuthStore((s) => s.email)
  const logout = useAuthStore((s) => s.logout)

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="hidden h-14 shrink-0 items-center justify-between border-b border-white/5 bg-admin-sidebar px-6 lg:flex">
      <div className="flex items-center gap-4">
        <h2 className="text-sm font-semibold text-white/90">Dashboard</h2>
        <Link
          to="/"
          className="text-xs text-white/60 hover:text-white/80 transition-colors"
        >
          Ver sitio publico
        </Link>
      </div>
      <div className="flex items-center gap-3">
        {email && (
          <span className="text-xs text-white/60">{email}</span>
        )}
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          Sistema Online
        </span>
        <Button
          variant="ghost"
          size="xs"
          onClick={handleLogout}
          className="text-white/60 hover:text-white/90"
        >
          <LogOut className="size-3.5" />
          Salir
        </Button>
      </div>
    </header>
  )
}
