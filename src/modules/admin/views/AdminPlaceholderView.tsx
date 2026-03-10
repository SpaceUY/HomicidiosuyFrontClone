import { Construction } from 'lucide-react'

interface AdminPlaceholderViewProps {
  title: string
  description: string
}

export function AdminPlaceholderView({ title, description }: AdminPlaceholderViewProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-white/5">
        <Construction className="size-8 text-white/60" />
      </div>
      <h2 className="text-xl font-semibold text-white/90">{title}</h2>
      <p className="mt-2 max-w-sm text-sm text-white/50">{description}</p>
      <p className="mt-4 text-xs text-white/60">Proximamente disponible</p>
    </div>
  )
}
