'use client'

import Link from 'next/link'
import { CheckCircle, Calendar, Clock, Users, MapPin, User, DoorOpen, Printer, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useLanguageStore } from '@/lib/store/language-store'
import { useBookingStore } from '@/lib/store/booking-store'

export function BookingConfirmation() {
  const { t } = useLanguageStore()
  const { bookingData, resetBooking } = useBookingStore()

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-8 text-center">
      {/* Success Icon */}
      <div className="flex justify-center">
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center animate-fade-in">
          <CheckCircle className="h-10 w-10 text-emerald-600" />
        </div>
      </div>

      {/* Title */}
      <div className="animate-slide-up">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-2">
          {t.booking.confirmation.title}
        </h2>
        <p className="text-muted-foreground">
          {t.booking.confirmation.subtitle}
        </p>
      </div>

      {/* Booking Details Card */}
      <Card className="text-left animate-slide-up" style={{ animationDelay: '100ms' }}>
        <CardContent className="p-6">
          <h3 className="font-semibold text-lg mb-4">{t.booking.confirmation.bookingDetails}</h3>
          
          <div className="space-y-4">
            {/* Restaurant */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.booking.confirmation.restaurant}</p>
                <p className="font-medium">{bookingData.restaurantName}</p>
                <p className="text-sm text-muted-foreground">{bookingData.hotelName}</p>
              </div>
            </div>

            <Separator />

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.booking.confirmation.bookingDate}</p>
                  <p className="font-medium">
                    {bookingData.date?.toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.booking.confirmation.bookingTime}</p>
                  <p className="font-medium">{bookingData.time}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Table & Guests */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-secondary">{bookingData.tableNumber}</span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.booking.confirmation.tableNumber}</p>
                  <p className="font-medium">Table {bookingData.tableNumber}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.booking.confirmation.guestCount}</p>
                  <p className="font-medium">{bookingData.guestsCount} Guests</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Guest Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.booking.confirmation.guestName}</p>
                  <p className="font-medium">{bookingData.guestName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <DoorOpen className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.booking.confirmation.roomNumber}</p>
                  <p className="font-medium">Room {bookingData.roomNumber}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Email Notice */}
      {bookingData.email && (
        <p className="text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '200ms' }}>
          {t.booking.confirmation.emailSent}
        </p>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '300ms' }}>
        <Button
          variant="outline"
          className="flex-1 h-12"
          onClick={handlePrint}
        >
          <Printer className="h-4 w-4" />
          {t.booking.confirmation.printReceipt}
        </Button>
        
        <Link href="/" className="flex-1" onClick={resetBooking}>
          <Button className="w-full h-12">
            {t.booking.confirmation.makeAnother}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
