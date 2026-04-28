'use client'

import { useState } from 'react'
import { format, addDays, isBefore, startOfDay } from 'date-fns'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import { useBookingStore } from '@/lib/store/booking-store'
import { toast } from 'sonner'

const timeSlots = [
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'
]

export function DateTimeSelection() {
  const { t, isRTL } = useLanguageStore()
  const { bookingData, updateBookingData, nextStep } = useBookingStore()
  const [calendarOpen, setCalendarOpen] = useState(false)

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      updateBookingData({ date })
      setCalendarOpen(false)
    }
  }

  const handleTimeSelect = (time: string) => {
    updateBookingData({ time })
  }

  const handleBack = () => {
    updateBookingData({
      restaurantId: null,
      restaurantName: null,
    })
  }

  const handleContinue = () => {
    if (!bookingData.date) {
      toast.error(t.booking.errors.dateRequired)
      return
    }
    if (!bookingData.time) {
      toast.error(t.booking.errors.timeRequired)
      return
    }
    nextStep()
  }

  const today = startOfDay(new Date())
  const maxDate = addDays(today, 30)

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={handleBack}
        className="mb-2"
      >
        <ArrowLeft className={cn('h-4 w-4', isRTL && 'rotate-180')} />
        <span>{t.common.back}</span>
      </Button>

      {/* Restaurant Info */}
      <div className="text-center pb-6 border-b">
        <p className="text-secondary font-medium">{bookingData.restaurantName}</p>
      </div>

      {/* Date Selection */}
      <div className="space-y-4">
        <label className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Calendar className="h-4 w-4" />
          {t.booking.form.selectDate}
        </label>
        
        <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                'w-full justify-start text-left font-normal h-12',
                !bookingData.date && 'text-muted-foreground'
              )}
            >
              <Calendar className="mr-2 h-4 w-4" />
              {bookingData.date ? (
                format(bookingData.date, 'EEEE, MMMM d, yyyy')
              ) : (
                t.booking.form.selectDate
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              mode="single"
              selected={bookingData.date || undefined}
              onSelect={handleDateSelect}
              disabled={(date) =>
                isBefore(date, today) || isBefore(maxDate, date)
              }
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Time Selection */}
      <div className="space-y-4">
        <label className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Clock className="h-4 w-4" />
          {t.booking.form.selectTime}
        </label>
        
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {timeSlots.map((time) => (
            <Button
              key={time}
              variant={bookingData.time === time ? 'default' : 'outline'}
              className={cn(
                'h-12 font-medium',
                bookingData.time === time && 'bg-secondary text-secondary-foreground'
              )}
              onClick={() => handleTimeSelect(time)}
            >
              {time}
            </Button>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div className="pt-6 border-t">
        <Button
          className="w-full h-12 text-base"
          onClick={handleContinue}
          disabled={!bookingData.date || !bookingData.time}
        >
          {t.common.next}
        </Button>
      </div>
    </div>
  )
}
