import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { VisuallyHidden } from 'radix-ui'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { AdminSidebar } from './AdminSidebar'
import { AdminHeader } from './AdminHeader'

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-admin text-white">
      {/* Mobile header */}
      <div className="fixed top-0 left-0 z-40 flex w-full items-center gap-2 border-b border-white/5 bg-admin-sidebar p-2 lg:hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menu de administracion"
          className="text-white hover:bg-white/10"
        >
          <Menu className="size-5" />
        </Button>
        <span className="text-sm font-bold">ADMIN PANEL</span>
      </div>

      {/* Mobile sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="w-60 border-white/5 bg-admin-sidebar p-0"
        >
          <VisuallyHidden.Root>
            <SheetTitle>Menu de administracion</SheetTitle>
            <SheetDescription>Navegacion del panel de administracion</SheetDescription>
          </VisuallyHidden.Root>
          <AdminSidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <AdminSidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col pt-12 lg:pt-0">
        <AdminHeader />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
