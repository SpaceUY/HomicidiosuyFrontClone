import { NavLink } from 'react-router-dom'
import {
  Bell,
  Users,
  Crosshair,
  Shield,
  FileText,
  LogOut,
  User,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/admin/alertas', label: 'Alertas', icon: Bell },
  { to: '/admin/usuarios', label: 'Usuarios', icon: Users },
  { to: '/admin/homicidios', label: 'Homicidios', icon: Crosshair },
  { to: '/admin/staff', label: 'Staff / Mods', icon: Shield },
  { to: '/admin/logs', label: 'Logs', icon: FileText },
]

interface AdminSidebarProps {
  onNavigate?: () => void
}

export function AdminSidebar({ onNavigate }: AdminSidebarProps) {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col bg-admin-sidebar border-r border-white/5">
      <div className="px-5 py-6">
        <h1 className="text-lg font-bold tracking-wide text-white/90">
          ADMIN PANEL
        </h1>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-purple-600 text-white'
                  : 'text-white/70 hover:bg-white/5 hover:text-white/90',
              )
            }
          >
            <Icon className="size-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/5 p-4">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-full bg-purple-600">
            <User className="size-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium">Admin</p>
            <p className="truncate text-xs text-white/60">Moderador</p>
          </div>
          <button
            className="text-white/60 hover:text-white/80 transition-colors"
            aria-label="Cerrar sesion"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
