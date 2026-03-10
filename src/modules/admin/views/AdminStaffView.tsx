import { Shield, Star, Clock, MessageSquare, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface StaffMember {
  id: string
  name: string
  email: string
  role: 'admin' | 'moderator' | 'editor'
  status: 'online' | 'offline' | 'away'
  joinedAt: string
  actionsThisMonth: number
  resolvedReports: number
  postsReviewed: number
}

const MOCK_STAFF: StaffMember[] = [
  {
    id: 's1',
    name: 'Pedro Gonzalez',
    email: 'pedro.g@homicidiosuy.com',
    role: 'admin',
    status: 'online',
    joinedAt: '2025-06-01',
    actionsThisMonth: 142,
    resolvedReports: 23,
    postsReviewed: 89,
  },
  {
    id: 's2',
    name: 'Maria Rodriguez',
    email: 'maria.r@homicidiosuy.com',
    role: 'moderator',
    status: 'online',
    joinedAt: '2025-09-03',
    actionsThisMonth: 98,
    resolvedReports: 31,
    postsReviewed: 67,
  },
  {
    id: 's3',
    name: 'Valentina Suarez',
    email: 'valentina.s@homicidiosuy.com',
    role: 'moderator',
    status: 'away',
    joinedAt: '2025-08-20',
    actionsThisMonth: 76,
    resolvedReports: 18,
    postsReviewed: 54,
  },
  {
    id: 's4',
    name: 'Santiago Morales',
    email: 'santiago.m@homicidiosuy.com',
    role: 'editor',
    status: 'offline',
    joinedAt: '2025-12-10',
    actionsThisMonth: 45,
    resolvedReports: 5,
    postsReviewed: 120,
  },
  {
    id: 's5',
    name: 'Lucia Acosta',
    email: 'lucia.a@homicidiosuy.com',
    role: 'moderator',
    status: 'online',
    joinedAt: '2026-01-15',
    actionsThisMonth: 63,
    resolvedReports: 14,
    postsReviewed: 42,
  },
]

const ROLE_CONFIG: Record<string, { color: string; icon: typeof Shield }> = {
  admin: { color: 'bg-purple-500/20 text-purple-400', icon: Shield },
  moderator: { color: 'bg-blue-500/20 text-blue-400', icon: Star },
  editor: { color: 'bg-orange-500/20 text-orange-400', icon: MessageSquare },
}

const STATUS_DOT: Record<string, string> = {
  online: 'bg-emerald-400',
  away: 'bg-yellow-400',
  offline: 'bg-white/30',
}

const STATUS_LABEL: Record<string, string> = {
  online: 'En linea',
  away: 'Ausente',
  offline: 'Desconectado',
}

export function AdminStaffView() {
  const totalActions = MOCK_STAFF.reduce((sum, s) => sum + s.actionsThisMonth, 0)
  const totalResolved = MOCK_STAFF.reduce((sum, s) => sum + s.resolvedReports, 0)
  const onlineCount = MOCK_STAFF.filter((s) => s.status === 'online').length

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-purple-600/20">
              <Shield className="size-5 text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{MOCK_STAFF.length}</p>
              <p className="text-xs text-white/60">Miembros del Staff</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-600/20">
              <CheckCircle className="size-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{onlineCount}</p>
              <p className="text-xs text-white/60">En Linea Ahora</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-600/20">
              <Clock className="size-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalActions}</p>
              <p className="text-xs text-white/60">Acciones Este Mes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Staff cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {MOCK_STAFF.map((member) => {
          const roleConfig = ROLE_CONFIG[member.role]
          const RoleIcon = roleConfig.icon
          return (
            <div key={member.id} className="rounded-xl bg-white/5 p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="flex size-12 items-center justify-center rounded-full bg-white/10 text-lg font-bold text-white/70">
                      {member.name.charAt(0)}
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-2 border-[#0f0f23] ${STATUS_DOT[member.status]}`} />
                  </div>
                  <div>
                    <p className="font-medium text-white/90">{member.name}</p>
                    <p className="text-xs text-white/50">{member.email}</p>
                  </div>
                </div>
                <Badge variant="secondary" className={roleConfig.color}>
                  <RoleIcon className="mr-1 size-3" />
                  {member.role}
                </Badge>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-white/50">
                <div className={`size-2 rounded-full ${STATUS_DOT[member.status]}`} />
                <span>{STATUS_LABEL[member.status]}</span>
                <span className="mx-1">-</span>
                <span>Desde {member.joinedAt}</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-lg font-bold text-white/90">{member.actionsThisMonth}</p>
                  <p className="text-[10px] text-white/50">Acciones</p>
                </div>
                <div className="rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-lg font-bold text-white/90">{member.resolvedReports}</p>
                  <p className="text-[10px] text-white/50">Reportes</p>
                </div>
                <div className="rounded-lg bg-white/5 p-2 text-center">
                  <p className="text-lg font-bold text-white/90">{member.postsReviewed}</p>
                  <p className="text-[10px] text-white/50">Revisados</p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 border-white/10 text-white/70 text-xs">
                  Ver Actividad
                </Button>
                <Button variant="outline" size="sm" className="flex-1 border-white/10 text-white/70 text-xs">
                  Editar Permisos
                </Button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Resolved reports summary */}
      <div className="rounded-xl bg-white/5 p-5">
        <h3 className="mb-3 text-sm font-semibold text-white/80">Resumen de Reportes Resueltos</h3>
        <div className="space-y-2">
          {MOCK_STAFF
            .sort((a, b) => b.resolvedReports - a.resolvedReports)
            .map((member) => (
              <div key={member.id} className="flex items-center gap-3">
                <span className="w-32 truncate text-sm text-white/70">{member.name}</span>
                <div className="flex-1">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                      style={{ width: `${(member.resolvedReports / totalResolved) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="w-8 text-right text-xs font-medium text-white/70">{member.resolvedReports}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
