import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useDashboardStore } from '@/common/store/dashboardStore'
import { topics } from '../data/topics'
import type { TopicTab } from '../types'

const CATEGORY_LABELS: Record<TopicTab, string> = {
  area: 'Área',
  justicia: 'Justicia',
  otros: 'Otros',
}

const CATEGORY_BADGE_COLORS: Record<TopicTab, string> = {
  area: 'bg-blue-500/20 text-blue-400',
  justicia: 'bg-emerald-500/20 text-emerald-400',
  otros: 'bg-slate-500/20 text-slate-400',
}

const STATUS_BADGE: Record<string, string> = {
  Activo: 'bg-green-500/20 text-green-400',
  Cerrado: 'bg-red-500/20 text-red-400',
}

export function RightSidebar() {
  const activeTopicTab = useDashboardStore((s) => s.activeTopicTab)
  const setActiveTopicTab = useDashboardStore((s) => s.setActiveTopicTab)

  const categoryCount = (tab: TopicTab) =>
    topics.filter((t) => t.category === tab).length

  const filteredTopics = topics.filter((t) => t.category === activeTopicTab)

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div>
        <h2 className="text-lg font-bold tracking-tight">Comunidad</h2>
        <p className="text-xs text-muted-foreground">
          Discusiones y reportes de la comunidad
        </p>
      </div>

      <div className="flex gap-2">
        {(Object.keys(CATEGORY_LABELS) as TopicTab[]).map((tab) => (
          <Badge key={tab} variant="secondary" className={CATEGORY_BADGE_COLORS[tab]}>
            {CATEGORY_LABELS[tab]} ({categoryCount(tab)})
          </Badge>
        ))}
      </div>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center gap-3 pt-6 text-center">
          <CardTitle className="text-sm">Únete a la comunidad</CardTitle>
          <p className="text-xs text-muted-foreground">
            Participa en discusiones, reporta incidentes y mantente informado.
          </p>
          <Button className="w-full" size="sm">
            Iniciar con Google
          </Button>
        </CardContent>
      </Card>

      <Tabs
        value={activeTopicTab}
        onValueChange={(v) => setActiveTopicTab(v as TopicTab)}
      >
        <TabsList className="w-full">
          {(Object.keys(CATEGORY_LABELS) as TopicTab[]).map((tab) => (
            <TabsTrigger key={tab} value={tab} className="flex-1">
              {CATEGORY_LABELS[tab]}
            </TabsTrigger>
          ))}
        </TabsList>

        {(Object.keys(CATEGORY_LABELS) as TopicTab[]).map((tab) => (
          <TabsContent key={tab} value={tab} className="mt-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Temas Recientes</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-64 px-4 pb-4">
                  <div className="flex flex-col gap-2">
                    {filteredTopics.length === 0 && (
                      <p className="py-4 text-center text-xs text-muted-foreground">
                        No hay temas en esta categoría.
                      </p>
                    )}
                    {filteredTopics.map((t) => (
                      <Link
                        key={t.id}
                        to={`/community/post/${t.id}`}
                        className="block rounded-lg border border-border p-3 transition-colors hover:bg-accent"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium leading-tight">
                            {t.title}
                          </p>
                          <Badge
                            variant="secondary"
                            className={`shrink-0 ${STATUS_BADGE[t.status] ?? ''}`}
                          >
                            {t.status}
                          </Badge>
                        </div>
                        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                          <span>@{t.author}</span>
                          <span>{t.date}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{t.votes} votos</span>
                          <span>{t.comments} comentarios</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
