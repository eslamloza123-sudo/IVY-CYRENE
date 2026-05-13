'use client'

import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguageStore } from '@/lib/store/language-store'
import { useBookingStore } from '@/lib/store/booking-store'
import { RestaurantCard } from '@/components/restaurants/restaurant-card'
import { cn } from '@/lib/utils'
import type { Restaurant } from '@/lib/types/database'

interface RestaurantSelectionProps {
  restaurants: Restaurant[]
  hotelName: string
}

export function RestaurantSelection({ restaurants, hotelName }: RestaurantSelectionProps) {
  const { t, isRTL } = useLanguageStore()
  const { updateBookingData, setStep } = useBookingStore()

  const handleBack = () => {
    updateBookingData({
      hotelId: null,
      hotelName: null,
    })
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={handleBack}
        className="mb-6"
      >
        <ArrowLeft className={cn('h-4 w-4', isRTL && 'rotate-180')} />
        <span>{t.common.back}</span>
      </Button>

      <div className="text-center mb-10">
        <p className="text-secondary font-medium mb-2">{hotelName}</p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-3">
          {t.restaurants.title}
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          {t.restaurants.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {restaurants.map((restaurant, index) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  )
}
