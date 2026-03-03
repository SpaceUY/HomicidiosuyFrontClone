interface AppLayoutProps {
  leftSidebar: React.ReactNode
  center: React.ReactNode
  rightSidebar: React.ReactNode
}

export function AppLayout({ leftSidebar, center, rightSidebar }: AppLayoutProps) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-80 shrink-0 flex-col overflow-y-auto border-r border-border lg:flex">
        {leftSidebar}
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">{center}</main>

      <aside className="hidden w-80 shrink-0 flex-col overflow-y-auto border-l border-border lg:flex">
        {rightSidebar}
      </aside>
    </div>
  )
}
