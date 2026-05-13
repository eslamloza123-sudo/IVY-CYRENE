'use client'

import { useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import { useBookingStore } from '@/lib/store/booking-store'
import { HotelSelection } from './steps/hotel-selection'
import { RestaurantSelection } from './steps/restaurant-selection'
import { DateTimeSelection } from './steps/date-time-selection'
import { GuestDetails } from './steps/guest-details'
import { TableSelection } from './steps/table-selection'
import { BookingConfirmation } from './steps/booking-confirmation'
import type { Hotel, Restaurant, Table } from '@/lib/types/database'

interface BookingFlowProps {
  hotels: Hotel[]
  restaurants: Restaurant[]
  tables: Table[]
}

export function BookingFlow({ hotels, restaurants, tables }: BookingFlowProps) {
  const searchParams = useSearchParams()
  const { t, isRTL } = useLanguageStore()
  const { currentStep, bookingData, updateBookingData, setStep } = useBookingStore()

  // Handle URL params for hotel pre-selection
  useEffect(() => {
    const hotelSlug = searchParams.get('hotel')
    if (hotelSlug && !bookingData.hotelId) {
      const hotel = hotels.find(h => h.slug === hotelSlug)
      if (hotel) {
        updateBookingData({
          hotelId: hotel.id,
          hotelName: hotel.name,
        })
      }
    }
  }, [searchParams, hotels, bookingData.hotelId, updateBookingData])

  const steps = [
    { id: 1, label: t.booking.steps.dateTime },
    { id: 2, label: t.booking.steps.guestDetails },
    { id: 3, label: t.booking.steps.tableSelection },
    { id: 4, label: t.booking.steps.confirmation },
  ]

  // Filter restaurants by selected hotel
  const filteredRestaurants = useMemo(() => {
    if (!bookingData.hotelId) return restaurants
    return restaurants.filter(r => r.hotel_id === bookingData.hotelId)
  }, [restaurants, bookingData.hotelId])

  // Filter tables by selected restaurant
  const filteredTables = useMemo(() => {
    if (!bookingData.restaurantId) return tables
    return tables.filter(t => t.restaurant_id === bookingData.restaurantId)
  }, [tables, bookingData.restaurantId])

  // If no hotel selected, show hotel selection
  if (!bookingData.hotelId) {
    return (
      <div className="container mx-auto px-4 py-8" dir={isRTL ? 'rtl' : 'ltr'}>
        <HotelSelection hotels={hotels} />
      </div>
    )
  }

  // If no restaurant selected, show restaurant selection
  if (!bookingData.restaurantId) {
    return (
      <div className="container mx-auto px-4 py-8" dir={isRTL ? 'rtl' : 'ltr'}>
        <RestaurantSelection 
          restaurants={filteredRestaurants} 
          hotelName={bookingData.hotelName || ''} 
        />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-2">
            {t.booking.title}
          </h1>
          <p className="text-muted-foreground">
            {t.booking.subtitle}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
                      currentStep > step.id
                        ? 'bg-secondary text-secondary-foreground'
                        : currentStep === step.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={cn(
                      'mt-2 text-xs text-center hidden sm:block',
                      currentStep >= step.id
                        ? 'text-foreground font-medium'
                        : 'text-muted-foreground'
                    )}
                  >
                    {step.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      'h-0.5 flex-1 mx-2',
                      currentStep > step.id ? 'bg-secondary' : 'bg-muted'
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="glass rounded-2xl p-6 sm:p-8 shadow-luxury">
          {currentStep === 1 && <DateTimeSelection />}
          {currentStep === 2 && <GuestDetails />}
          {currentStep === 3 && <TableSelection tables={filteredTables} />}
          {currentStep === 4 && <BookingConfirmation />}
        </div>
      </div>
    </div>
  )
}
