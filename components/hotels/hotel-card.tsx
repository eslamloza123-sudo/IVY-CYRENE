'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import type { Hotel } from '@/lib/types/database'

interface HotelCardProps {
  hotel: Hotel
  className?: string
}

export function HotelCard({ hotel, className }: HotelCardProps) {
  const { t, isRTL } = useLanguageStore()

  // Get localized content
  const hotelContent = hotel.slug === 'cyrene-island' 
    ? t.home.hotels.cyreneIsland 
    : t.home.hotels.cyreneSharm

  return (
    <Card
      className={cn(
        'group overflow-hidden border-0 shadow-luxury hover:shadow-luxury-lg transition-all duration-500',
        className
      )}
    >
      <div className="relative h-64 sm:h-72 overflow-hidden">
        <Image
          src={hotel.image_url || '/images/hotels/placeholder.jpg'}
          alt={hotelContent.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        
        {/* Location Badge */}
        <div className="absolute top-4 left-4 right-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs font-medium text-foreground">
            <MapPin className="h-3 w-3" />
            <span>{hotel.slug === 'cyrene-island' ? 'Island Resort' : 'Sharm El Sheikh'}</span>
          </div>
        </div>

        {/* Hotel Name Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-serif font-bold text-white mb-1">
            {hotelContent.name}
          </h3>
        </div>
      </div>

      <CardContent className="p-6">
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {hotelContent.description}
        </p>
        
        <Link href={`/book?hotel=${hotel.slug}`}>
          <Button 
            className="w-full group/btn bg-primary hover:bg-primary/90"
            size="lg"
          >
            <span>{t.restaurants.bookNow}</span>
            <ArrowRight className={cn(
              'h-4 w-4 transition-transform',
              isRTL ? 'rotate-180 group-hover/btn:-translate-x-1' : 'group-hover/btn:translate-x-1'
            )} />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
