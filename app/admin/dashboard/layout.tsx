'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutDashboard,
  Utensils,
  TableProperties,
  Calendar,
  BarChart3,
  Clock,
  FileText,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'

interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { t, isRTL } = useLanguageStore()
  const [isOpen, setIsOpen] = useState(false)
  const [adminUser, setAdminUser] = useState<{ name: string; email: string } | null>(null)

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('admin_token')
    const user = localStorage.getItem('admin_user')
    
    if (!token || !user) {
      router.push('/admin')
      return
    }

    try {
      setAdminUser(JSON.parse(user))
    } catch {
      router.push('/admin')
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    router.push('/admin')
  }

  const navItems: NavItem[] = [
    { href: '/admin/dashboard', label: t.admin.dashboard.title, icon: LayoutDashboard },
    { href: '/admin/dashboard/restaurants', label: t.admin.restaurants.title, icon: Utensils },
    { href: '/admin/dashboard/tables', label: t.admin.tables.title, icon: TableProperties },
    { href: '/admin/dashboard/bookings', label: t.admin.bookings.title, icon: Calendar },
    { href: '/admin/dashboard/analytics', label: t.admin.analytics.title, icon: BarChart3 },
    { href: '/admin/dashboard/availability', label: t.admin.availability.title, icon: Clock },
    { href: '/admin/dashboard/content', label: t.admin.content.title, icon: FileText },
  ]

  const isActive = (href: string) => {
    if (href === '/admin/dashboard') return pathname === href
    return pathname.startsWith(href)
  }

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/admin/dashboard" className="flex flex-col">
          <span className="text-xl font-serif font-bold text-sidebar-foreground">
            IVY CYRENE
          </span>
          <span className="text-xs uppercase tracking-[0.15em] text-sidebar-foreground/60">
            Admin Panel
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 p-4">
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive(item.href)
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
              {isActive(item.href) && (
                <ChevronRight className={cn('h-4 w-4 ml-auto', isRTL && 'rotate-180')} />
              )}
            </Link>
          ))}
        </nav>
      </ScrollArea>

      {/* User & Logout */}
      <div className="p-4 border-t border-sidebar-border">
        {adminUser && (
          <div className="mb-3 px-3">
            <p className="text-sm font-medium text-sidebar-foreground">{adminUser.name || 'Admin'}</p>
            <p className="text-xs text-sidebar-foreground/60">{adminUser.email}</p>
          </div>
        )}
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="h-4 w-4 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  )

  if (!adminUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border hidden lg:block">
        <NavContent />
      </aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 lg:hidden bg-sidebar border-b border-sidebar-border">
        <div className="flex items-center justify-between h-16 px-4">
          <Link href="/admin/dashboard" className="flex flex-col">
            <span className="text-lg font-serif font-bold text-sidebar-foreground">
              IVY CYRENE
            </span>
          </Link>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-sidebar-foreground">
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </SheetTrigger>
            <SheetContent side={isRTL ? 'right' : 'left'} className="w-64 p-0 bg-sidebar">
              <SheetTitle className="sr-only">Admin Navigation</SheetTitle>
              <NavContent />
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="lg:pl-64">
        <div className="min-h-screen">{children}</div>
      </main>
    </div>
  )
}
