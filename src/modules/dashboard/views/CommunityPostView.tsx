import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, User, Shield, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { topics } from '../data/topics'
import type { CommunityPost, CommunityReply } from '../types'

const CATEGORY_LABELS: Record<string, string> = {
  area: 'Area',
  justicia: 'Justicia',
  otros: 'Otros',
}

const CATEGORY_COLORS: Record<string, string> = {
  area: 'bg-blue-500/20 text-blue-400',
  justicia: 'bg-emerald-500/20 text-emerald-400',
  otros: 'bg-slate-500/20 text-slate-400',
}

const STATUS_COLORS: Record<string, string> = {
  Activo: 'bg-green-500/20 text-green-400',
  Cerrado: 'bg-red-500/20 text-red-400',
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days === 0) return 'hoy'
  if (days === 1) return 'ayer'
  if (days < 7) return `hace ${days} dias`
  if (days < 30) return `hace ${Math.floor(days / 7)} semanas`
  return `hace ${Math.floor(days / 30)} meses`
}

function ReplyCard({ reply }: { reply: CommunityReply }) {
  return (
    <div className="flex gap-3 rounded-lg bg-card p-4">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
        {reply.isModerator ? (
          <Shield className="size-4 text-emerald-400" />
        ) : (
          <User className="size-4 text-muted-foreground" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">@{reply.authorName}</span>
          {reply.isModerator && (
            <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 text-[10px]">
              Moderador
            </Badge>
          )}
          <span className="text-xs text-muted-foreground">{timeAgo(reply.createdAt)}</span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{reply.content}</p>
      </div>
    </div>
  )
}

function PostContent({ post }: { post: CommunityPost }) {
  return (
    <div className="mx-auto max-w-2xl space-y-6 p-4 sm:p-6">
      {/* Back button */}
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="size-4" />
        Volver al dashboard
      </Link>

      {/* Post card */}
      <article className="rounded-xl bg-card p-5 sm:p-6">
        {/* Author row */}
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-muted">
            <User className="size-5 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium">@{post.author}</p>
            <p className="text-xs text-muted-foreground">{timeAgo(post.date)}</p>
          </div>
        </div>

        {/* Title */}
        <h1 className="mt-4 text-xl font-bold">{post.title}</h1>

        {/* Badges */}
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge variant="secondary" className={CATEGORY_COLORS[post.category] ?? ''}>
            {CATEGORY_LABELS[post.category] ?? post.category}
          </Badge>
          <Badge variant="secondary" className={STATUS_COLORS[post.status] ?? ''}>
            {post.status}
          </Badge>
          <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
            HomicidiosUY
          </Badge>
        </div>

        {/* Content */}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{post.content}</p>

        {/* Reactions row */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
          {post.reactions.map((r) => (
            <button
              key={r.label}
              type="button"
              className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs transition-colors hover:bg-accent"
            >
              <span>{r.emoji}</span>
              <span>{r.count}</span>
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
            <MessageSquare className="size-3.5" />
            <span>{post.replies.length} respuestas</span>
          </div>
        </div>
      </article>

      {/* Replies section */}
      <section>
        <h2 className="mb-3 text-sm font-semibold">
          Respuestas ({post.replies.length})
        </h2>
        {post.replies.length === 0 ? (
          <p className="text-sm text-muted-foreground">Sin respuestas aun. Se el primero en responder.</p>
        ) : (
          <div className="space-y-3">
            {post.replies.map((reply) => (
              <ReplyCard key={reply.id} reply={reply} />
            ))}
          </div>
        )}
      </section>

      {/* Reply input */}
      <section className="rounded-xl bg-card p-4">
        <h3 className="mb-2 text-sm font-semibold">Responder</h3>
        <Textarea
          placeholder="Escribe tu respuesta..."
          rows={3}
          className="resize-none"
        />
        <div className="mt-3 flex justify-end">
          <Button size="sm">
            <MessageSquare className="size-3.5" />
            Responder
          </Button>
        </div>
      </section>
    </div>
  )
}

export function CommunityPostView() {
  const { id } = useParams<{ id: string }>()
  const post = topics.find((t) => t.id === id)

  if (!post) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-background text-foreground">
        <p className="text-muted-foreground">Tema no encontrado.</p>
        <Button asChild variant="outline">
          <Link to="/">Volver al dashboard</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PostContent post={post} />
    </div>
  )
}
