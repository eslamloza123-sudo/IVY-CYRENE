'use client'

import { useLanguageStore } from '@/lib/store/language-store'
import { useBookingStore } from '@/lib/store/booking-store'
import { HotelCard } from '@/components/hotels/hotel-card'
import type { Hotel } from '@/lib/types/database'

interface HotelSelectionProps {
  hotels: Hotel[]
}

export function HotelSelection({ hotels }: HotelSelectionProps) {
  const { t } = useLanguageStore()

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-3">
          {t.home.selectHotel.title}
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          {t.home.selectHotel.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
  )
}
