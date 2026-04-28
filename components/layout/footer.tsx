'use client'

import Link from 'next/link'
import { useLanguageStore } from '@/lib/store/language-store'

export function Footer() {
  const { isRTL } = useLanguageStore()

  return (
    <footer
      className="bg-primary text-primary-foreground"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex flex-col mb-4">
              <span className="text-2xl font-serif font-bold tracking-wide text-gold-gradient">
                IVY CYRENE
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60">
                Hotels & Resorts
              </span>
            </div>
            <p className="text-primary-foreground/70 text-sm max-w-md leading-relaxed">
              Experience the pinnacle of luxury hospitality at Ivy Cyrene Hotels. 
              Our world-class restaurants offer an unforgettable culinary journey.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-secondary mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  className="text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  Book a Table
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-secondary mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Sharm El Sheikh, Egypt</li>
              <li>+20 123 456 7890</li>
              <li>reservations@ivycyrene.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            &copy; {new Date().getFullYear()} Ivy Cyrene Hotels. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="#"
              className="text-primary-foreground/50 hover:text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-primary-foreground/50 hover:text-secondary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
