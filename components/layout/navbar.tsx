'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Globe, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import { locales, localeNames, type Locale } from '@/lib/i18n/translations'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { locale, setLocale, t, isRTL } = useLanguageStore()

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/book', label: t.nav.booking },
  ]

  return (
    <header
      className="sticky top-0 z-50 w-full glass border-b border-border/40"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex flex-col">
              <span className="text-xl font-serif font-bold text-primary tracking-wide">
                IVY CYRENE
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground -mt-1">
                Hotels & Resorts
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                  isActive(link.href)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground/80 hover:text-foreground hover:bg-muted'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">{localeNames[locale]}</span>
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                {locales.map((loc) => (
                  <DropdownMenuItem
                    key={loc}
                    onClick={() => setLocale(loc as Locale)}
                    className={cn(
                      'cursor-pointer',
                      locale === loc && 'bg-accent'
                    )}
                  >
                    {localeNames[loc as Locale]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Admin Link (Desktop) */}
            <Link href="/admin" className="hidden md:block">
              <Button variant="outline" size="sm">
                {t.nav.admin}
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </SheetTrigger>
              <SheetContent side={isRTL ? 'left' : 'right'} className="w-72">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col gap-6 mt-8">
                  <nav className="flex flex-col gap-2">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          'px-4 py-3 text-base font-medium rounded-lg transition-colors',
                          isActive(link.href)
                            ? 'bg-primary text-primary-foreground'
                            : 'text-foreground/80 hover:text-foreground hover:bg-muted'
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                    <Link
                      href="/admin"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-3 text-base font-medium rounded-lg text-foreground/80 hover:text-foreground hover:bg-muted"
                    >
                      {t.nav.admin}
                    </Link>
                  </nav>

                  {/* Mobile Language Selection */}
                  <div className="border-t pt-4">
                    <p className="px-4 text-sm text-muted-foreground mb-2">
                      {t.nav.selectLanguage}
                    </p>
                    <div className="grid grid-cols-2 gap-2 px-2">
                      {locales.map((loc) => (
                        <Button
                          key={loc}
                          variant={locale === loc ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => {
                            setLocale(loc as Locale)
                            setIsOpen(false)
                          }}
                          className="justify-center"
                        >
                          {localeNames[loc as Locale]}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
