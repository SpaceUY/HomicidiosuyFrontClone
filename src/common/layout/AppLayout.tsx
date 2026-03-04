import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { VisuallyHidden } from 'radix-ui'

interface AppLayoutProps {
  leftSidebar: React.ReactNode
  center: React.ReactNode
  rightSidebar: React.ReactNode
}

export function AppLayout({ leftSidebar, center, rightSidebar }: AppLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Mobile header - visible only below lg */}
      <div className="fixed top-0 left-0 z-40 flex w-full items-center gap-2 border-b border-border bg-background/95 p-2 backdrop-blur lg:hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú"
        >
          <Menu className="size-5" />
        </Button>
        <span className="text-sm font-bold">HomicidiosUY</span>
      </div>

      {/* Mobile sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[90vw] overflow-y-auto p-0 sm:max-w-md">
          <VisuallyHidden.Root>
            <SheetTitle>Navegación</SheetTitle>
            <SheetDescription>Panel de navegación y contenido lateral</SheetDescription>
          </VisuallyHidden.Root>
          <Tabs defaultValue="datos" className="flex h-full flex-col">
            <TabsList className="mx-4 mt-12 w-auto">
              <TabsTrigger value="datos" className="flex-1">Datos</TabsTrigger>
              <TabsTrigger value="comunidad" className="flex-1">Comunidad</TabsTrigger>
            </TabsList>
            <TabsContent value="datos" className="flex-1 overflow-y-auto">
              {leftSidebar}
            </TabsContent>
            <TabsContent value="comunidad" className="flex-1 overflow-y-auto">
              {rightSidebar}
            </TabsContent>
          </Tabs>
        </SheetContent>
      </Sheet>

      {/* Desktop left sidebar */}
      <aside className="hidden w-80 shrink-0 flex-col overflow-y-auto border-r border-border lg:flex">
        {leftSidebar}
      </aside>

      {/* Main content - add top padding on mobile for the header */}
      <main className="flex min-w-0 flex-1 flex-col pt-12 lg:pt-0">{center}</main>

      {/* Desktop right sidebar */}
      <aside className="hidden w-80 shrink-0 flex-col overflow-y-auto border-l border-border lg:flex">
        {rightSidebar}
      </aside>
    </div>
  )
}
