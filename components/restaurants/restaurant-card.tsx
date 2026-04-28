'use client'

import Image from 'next/image'
import { Clock, Users, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import { useBookingStore } from '@/lib/store/booking-store'
import type { Restaurant } from '@/lib/types/database'

interface RestaurantCardProps {
  restaurant: Restaurant
  onSelect?: () => void
  className?: string
}

const restaurantImages: Record<string, string> = {
  italian: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  mexican: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80',
  seafood: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
  oriental: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
}

export function RestaurantCard({ restaurant, onSelect, className }: RestaurantCardProps) {
  const { t, isRTL } = useLanguageStore()
  const { updateBookingData, nextStep } = useBookingStore()

  const formatTime = (time: string) => {
    const [hours] = time.split(':')
    const hour = parseInt(hours)
    const suffix = hour >= 12 ? 'PM' : 'AM'
    const displayHour = hour > 12 ? hour - 12 : hour
    return `${displayHour}:00 ${suffix}`
  }

  const getStatusBadge = () => {
    switch (restaurant.status) {
      case 'open':
        return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">{t.restaurants.status.open}</Badge>
      case 'closed':
        return <Badge variant="secondary" className="bg-gray-500/10 text-gray-600">{t.restaurants.status.closed}</Badge>
      case 'fully_booked':
        return <Badge variant="destructive" className="bg-red-500/10 text-red-600 border-red-500/20">{t.restaurants.status.fullyBooked}</Badge>
    }
  }

  const handleSelect = () => {
    updateBookingData({
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
    })
    if (onSelect) {
      onSelect()
    } else {
      nextStep()
    }
  }

  const imageUrl = restaurant.image_url || restaurantImages[restaurant.slug] || restaurantImages.italian

  return (
    <Card
      className={cn(
        'group overflow-hidden border-0 shadow-luxury hover:shadow-luxury-lg transition-all duration-500',
        className
      )}
    >
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <Image
          src={imageUrl}
          alt={restaurant.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          {getStatusBadge()}
        </div>

        {/* Restaurant Name Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-serif font-bold text-white">
            {restaurant.name}
          </h3>
        </div>
      </div>

      <CardContent className="p-5">
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
          {restaurant.description}
        </p>

        {/* Opening Hours */}
        <div className="flex items-center gap-4 mb-4 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>
              {formatTime(restaurant.opening_time)} - {formatTime(restaurant.closing_time)}
            </span>
          </div>
        </div>

        <Button
          onClick={handleSelect}
          disabled={restaurant.status !== 'open'}
          className="w-full group/btn"
          variant={restaurant.status === 'open' ? 'default' : 'secondary'}
        >
          <span>
            {restaurant.status === 'open'
              ? t.restaurants.bookNow
              : restaurant.status === 'closed'
              ? t.restaurants.status.closed
              : t.restaurants.status.fullyBooked}
          </span>
          {restaurant.status === 'open' && (
            <ArrowRight className={cn(
              'h-4 w-4 transition-transform',
              isRTL ? 'rotate-180 group-hover/btn:-translate-x-1' : 'group-hover/btn:translate-x-1'
            )} />
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
