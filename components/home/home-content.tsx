'use client'

import Link from 'next/link'
import { ArrowRight, Utensils, Star, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { HotelCard } from '@/components/hotels/hotel-card'
import { useLanguageStore } from '@/lib/store/language-store'
import { cn } from '@/lib/utils'
import type { Hotel } from '@/lib/types/database'

interface HomeContentProps {
  hotels: Hotel[]
}

export function HomeContent({ hotels }: HomeContentProps) {
  const { t, isRTL } = useLanguageStore()

  return (
    <div className="min-h-screen flex flex-col" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')`,
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 luxury-gradient opacity-80" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            {/* Decorative Element */}
            <div className="flex justify-center mb-6">
              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-secondary" />
                <Utensils className="h-6 w-6 text-secondary" />
                <div className="h-px w-12 bg-secondary" />
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight text-balance">
              {t.home.hero.title}
            </h1>
            <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-xl mx-auto text-pretty">
              {t.home.hero.subtitle}
            </p>

            <Link href="/book">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base px-8 py-6 h-auto group"
              >
                <span>{t.home.hero.cta}</span>
                <ArrowRight className={cn(
                  'h-5 w-5 transition-transform',
                  isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                )} />
              </Button>
            </Link>
          </div>
        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Utensils,
                title: '4 Restaurants',
                description: 'Italian, Mexican, Seafood & Oriental cuisine',
              },
              {
                icon: Star,
                title: 'Premium Dining',
                description: 'World-class chefs and exceptional service',
              },
              {
                icon: Clock,
                title: 'Easy Booking',
                description: 'Reserve your table in just a few clicks',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl glass shadow-luxury animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotels Selection Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-3">
              {t.home.selectHotel.title}
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              {t.home.selectHotel.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {hotels.map((hotel, index) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 luxury-gradient">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
              Ready for an Unforgettable Experience?
            </h2>
            <p className="text-white/70 mb-8">
              Book your table today and embark on a culinary journey like no other
            </p>
            <Link href="/book">
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base px-8"
              >
                {t.home.hero.cta}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
