import { Users, Search, MoreHorizontal, Shield, Ban, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface MockUser {
  id: string
  name: string
  email: string
  role: 'user' | 'moderator' | 'admin'
  status: 'active' | 'suspended' | 'pending'
  joinedAt: string
  lastActive: string
  postsCount: number
  reportsCount: number
}

const MOCK_USERS: MockUser[] = [
  {
    id: 'u1',
    name: 'Carlos Perez',
    email: 'carlos.p@email.com',
    role: 'user',
    status: 'active',
    joinedAt: '2025-11-15',
    lastActive: '2026-03-10',
    postsCount: 12,
    reportsCount: 0,
  },
  {
    id: 'u2',
    name: 'Maria Rodriguez',
    email: 'maria.r@email.com',
    role: 'moderator',
    status: 'active',
    joinedAt: '2025-09-03',
    lastActive: '2026-03-09',
    postsCount: 45,
    reportsCount: 0,
  },
  {
    id: 'u3',
    name: 'Juan Lopez',
    email: 'juan.l@email.com',
    role: 'user',
    status: 'suspended',
    joinedAt: '2026-01-20',
    lastActive: '2026-02-28',
    postsCount: 3,
    reportsCount: 5,
  },
  {
    id: 'u4',
    name: 'Ana Martinez',
    email: 'ana.m@email.com',
    role: 'user',
    status: 'active',
    joinedAt: '2026-02-10',
    lastActive: '2026-03-08',
    postsCount: 8,
    reportsCount: 1,
  },
  {
    id: 'u5',
    name: 'Pedro Gonzalez',
    email: 'pedro.g@email.com',
    role: 'admin',
    status: 'active',
    joinedAt: '2025-06-01',
    lastActive: '2026-03-10',
    postsCount: 67,
    reportsCount: 0,
  },
  {
    id: 'u6',
    name: 'Laura Fernandez',
    email: 'laura.f@email.com',
    role: 'user',
    status: 'pending',
    joinedAt: '2026-03-08',
    lastActive: '2026-03-08',
    postsCount: 0,
    reportsCount: 0,
  },
  {
    id: 'u7',
    name: 'Diego Silva',
    email: 'diego.s@email.com',
    role: 'user',
    status: 'active',
    joinedAt: '2025-12-05',
    lastActive: '2026-03-07',
    postsCount: 19,
    reportsCount: 2,
  },
  {
    id: 'u8',
    name: 'Valentina Suarez',
    email: 'valentina.s@email.com',
    role: 'moderator',
    status: 'active',
    joinedAt: '2025-08-20',
    lastActive: '2026-03-10',
    postsCount: 38,
    reportsCount: 0,
  },
]

const ROLE_BADGE: Record<string, string> = {
  admin: 'bg-purple-500/20 text-purple-400',
  moderator: 'bg-blue-500/20 text-blue-400',
  user: 'bg-white/10 text-white/60',
}

const STATUS_BADGE: Record<string, string> = {
  active: 'bg-emerald-500/20 text-emerald-400',
  suspended: 'bg-red-500/20 text-red-400',
  pending: 'bg-yellow-500/20 text-yellow-400',
}

const STATUS_LABEL: Record<string, string> = {
  active: 'Activo',
  suspended: 'Suspendido',
  pending: 'Pendiente',
}

export function AdminUsuariosView() {
  const totalUsers = MOCK_USERS.length
  const activeUsers = MOCK_USERS.filter((u) => u.status === 'active').length
  const suspendedUsers = MOCK_USERS.filter((u) => u.status === 'suspended').length

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-600/20">
              <Users className="size-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalUsers}</p>
              <p className="text-xs text-white/60">Total Usuarios</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-600/20">
              <CheckCircle className="size-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{activeUsers}</p>
              <p className="text-xs text-white/60">Activos</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-red-600/20">
              <Ban className="size-5 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{suspendedUsers}</p>
              <p className="text-xs text-white/60">Suspendidos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
          <Input
            placeholder="Buscar usuario por nombre o email..."
            className="bg-white/5 border-white/10 pl-10 text-white placeholder:text-white/30"
          />
        </div>
      </div>

      {/* Users table */}
      <div className="rounded-xl bg-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs text-white/50">
                <th className="px-4 py-3 font-medium">Usuario</th>
                <th className="px-4 py-3 font-medium">Rol</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">Posts</th>
                <th className="px-4 py-3 font-medium">Reportes</th>
                <th className="px-4 py-3 font-medium">Ultima Actividad</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-white/90">{user.name}</p>
                      <p className="text-xs text-white/50">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="secondary" className={ROLE_BADGE[user.role]}>
                      {user.role === 'admin' && <Shield className="mr-1 size-3" />}
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="secondary" className={STATUS_BADGE[user.status]}>
                      {STATUS_LABEL[user.status]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-white/70">{user.postsCount}</td>
                  <td className="px-4 py-3">
                    <span className={user.reportsCount > 0 ? 'text-red-400' : 'text-white/70'}>
                      {user.reportsCount}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-white/50">{user.lastActive}</td>
                  <td className="px-4 py-3">
                    <Button variant="ghost" size="sm" className="size-8 p-0 text-white/40 hover:text-white">
                      <MoreHorizontal className="size-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
