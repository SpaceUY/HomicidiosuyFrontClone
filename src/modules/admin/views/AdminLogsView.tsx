import { FileText, AlertTriangle, Info, CheckCircle, XCircle, Filter } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface LogEntry {
  id: string
  timestamp: string
  level: 'info' | 'warning' | 'error' | 'success'
  action: string
  user: string
  details: string
  module: string
}

const MOCK_LOGS: LogEntry[] = [
  {
    id: 'log1',
    timestamp: '2026-03-10 14:32:05',
    level: 'success',
    action: 'Homicide point created',
    user: 'pedro.g@homicidiosuy.com',
    details: 'Created point in Montevideo, Cerro Norte. ID: hp-a1b2c3',
    module: 'homicide-points',
  },
  {
    id: 'log2',
    timestamp: '2026-03-10 14:28:11',
    level: 'info',
    action: 'Dataset sync completed',
    user: 'system',
    details: 'All datasets synchronized successfully. Duration: 3.2s',
    module: 'data-store',
  },
  {
    id: 'log3',
    timestamp: '2026-03-10 13:45:22',
    level: 'warning',
    action: 'Rate limit approaching',
    user: 'system',
    details: 'External API rate limit at 85%. Requests may be throttled soon.',
    module: 'scraper',
  },
  {
    id: 'log4',
    timestamp: '2026-03-10 12:15:03',
    level: 'error',
    action: 'Dataset sync failed',
    user: 'system',
    details: 'Failed to sync historical-2025: Connection timeout after 15s.',
    module: 'data-store',
  },
  {
    id: 'log5',
    timestamp: '2026-03-10 11:50:47',
    level: 'success',
    action: 'User suspended',
    user: 'maria.r@homicidiosuy.com',
    details: 'User juan.l@email.com suspended for violating community guidelines.',
    module: 'users',
  },
  {
    id: 'log6',
    timestamp: '2026-03-10 10:33:19',
    level: 'info',
    action: 'Admin login',
    user: 'pedro.g@homicidiosuy.com',
    details: 'Successful login from IP 190.64.xx.xx',
    module: 'auth',
  },
  {
    id: 'log7',
    timestamp: '2026-03-10 09:12:55',
    level: 'success',
    action: 'Homicide point updated',
    user: 'valentina.s@homicidiosuy.com',
    details: 'Updated point hp-d4e5f6: changed weapon type to Arma Blanca.',
    module: 'homicide-points',
  },
  {
    id: 'log8',
    timestamp: '2026-03-09 23:45:00',
    level: 'info',
    action: 'Scheduled sync started',
    user: 'system',
    details: 'Nightly dataset synchronization initiated.',
    module: 'data-store',
  },
  {
    id: 'log9',
    timestamp: '2026-03-09 22:10:33',
    level: 'warning',
    action: 'Duplicate incident detected',
    user: 'system',
    details: 'Possible duplicate: incidents #142 and #147 share same coordinates and date.',
    module: 'homicide-points',
  },
  {
    id: 'log10',
    timestamp: '2026-03-09 20:05:17',
    level: 'error',
    action: 'API error',
    user: 'system',
    details: 'External API returned 503. Retry scheduled in 60s.',
    module: 'scraper',
  },
  {
    id: 'log11',
    timestamp: '2026-03-09 18:30:44',
    level: 'success',
    action: 'Report resolved',
    user: 'lucia.a@homicidiosuy.com',
    details: 'Community report #89 resolved: spam content removed.',
    module: 'community',
  },
  {
    id: 'log12',
    timestamp: '2026-03-09 16:22:08',
    level: 'info',
    action: 'Homicide point deleted',
    user: 'pedro.g@homicidiosuy.com',
    details: 'Deleted point hp-g7h8i9: duplicate entry.',
    module: 'homicide-points',
  },
]

const LEVEL_CONFIG: Record<string, { icon: typeof Info; color: string; badgeColor: string }> = {
  info: { icon: Info, color: 'text-blue-400', badgeColor: 'bg-blue-500/20 text-blue-400' },
  warning: { icon: AlertTriangle, color: 'text-yellow-400', badgeColor: 'bg-yellow-500/20 text-yellow-400' },
  error: { icon: XCircle, color: 'text-red-400', badgeColor: 'bg-red-500/20 text-red-400' },
  success: { icon: CheckCircle, color: 'text-emerald-400', badgeColor: 'bg-emerald-500/20 text-emerald-400' },
}

const MODULE_COLORS: Record<string, string> = {
  'homicide-points': 'bg-purple-500/20 text-purple-400',
  'data-store': 'bg-cyan-500/20 text-cyan-400',
  scraper: 'bg-orange-500/20 text-orange-400',
  users: 'bg-blue-500/20 text-blue-400',
  auth: 'bg-slate-500/20 text-slate-400',
  community: 'bg-emerald-500/20 text-emerald-400',
}

export function AdminLogsView() {
  const errorCount = MOCK_LOGS.filter((l) => l.level === 'error').length
  const warningCount = MOCK_LOGS.filter((l) => l.level === 'warning').length
  const todayCount = MOCK_LOGS.filter((l) => l.timestamp.startsWith('2026-03-10')).length

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-600/20">
              <FileText className="size-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{MOCK_LOGS.length}</p>
              <p className="text-xs text-white/60">Total Logs</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-emerald-600/20">
              <CheckCircle className="size-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{todayCount}</p>
              <p className="text-xs text-white/60">Hoy</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-yellow-600/20">
              <AlertTriangle className="size-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{warningCount}</p>
              <p className="text-xs text-white/60">Warnings</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-white/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-red-600/20">
              <XCircle className="size-5 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{errorCount}</p>
              <p className="text-xs text-white/60">Errors</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="border-white/10 text-white/70 text-xs">
          <Filter className="size-3" />
          Todos
        </Button>
        <Button variant="ghost" size="sm" className="text-blue-400 text-xs">info</Button>
        <Button variant="ghost" size="sm" className="text-emerald-400 text-xs">success</Button>
        <Button variant="ghost" size="sm" className="text-yellow-400 text-xs">warning</Button>
        <Button variant="ghost" size="sm" className="text-red-400 text-xs">error</Button>
      </div>

      {/* Log entries */}
      <div className="space-y-2">
        {MOCK_LOGS.map((log) => {
          const config = LEVEL_CONFIG[log.level]
          const LevelIcon = config.icon
          return (
            <div key={log.id} className="rounded-xl bg-white/5 p-4">
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 shrink-0 ${config.color}`}>
                  <LevelIcon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-white/90">{log.action}</span>
                    <Badge variant="secondary" className={`text-[10px] ${config.badgeColor}`}>
                      {log.level}
                    </Badge>
                    <Badge variant="secondary" className={`text-[10px] ${MODULE_COLORS[log.module] ?? 'bg-white/10 text-white/60'}`}>
                      {log.module}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-white/50">{log.details}</p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-white/40">
                    <span>{log.timestamp}</span>
                    <span>{log.user}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
