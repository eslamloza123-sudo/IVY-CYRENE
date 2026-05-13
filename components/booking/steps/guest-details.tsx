'use client'

import { useState } from 'react'
import { format, addDays, isBefore, startOfDay } from 'date-fns'
import { Calendar, User, DoorOpen, Users, Mail, Phone, MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import { useBookingStore } from '@/lib/store/booking-store'
import { toast } from 'sonner'

export function GuestDetails() {
  const { t } = useLanguageStore()
  const { bookingData, updateBookingData, nextStep, prevStep } = useBookingStore()
  const [departureCalendarOpen, setDepartureCalendarOpen] = useState(false)

  const handleContinue = () => {
    if (!bookingData.guestName.trim()) {
      toast.error(t.booking.errors.nameRequired)
      return
    }
    if (!bookingData.roomNumber.trim()) {
      toast.error(t.booking.errors.roomRequired)
      return
    }
    if (!bookingData.departureDate) {
      toast.error(t.booking.errors.departureDateRequired)
      return
    }
    nextStep()
  }

  const today = startOfDay(new Date())
  const maxDepartureDate = addDays(today, 365)

  return (
    <div className="space-y-6">
      {/* Guest Name */}
      <FieldGroup>
        <Field>
          <FieldLabel className="flex items-center gap-2">
            <User className="h-4 w-4" />
            {t.booking.form.fullName}
          </FieldLabel>
          <Input
            value={bookingData.guestName}
            onChange={(e) => updateBookingData({ guestName: e.target.value })}
            placeholder="John Doe"
            className="h-12"
          />
        </Field>
      </FieldGroup>

      {/* Room Number & Departure Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <DoorOpen className="h-4 w-4" />
              {t.booking.form.roomNumber}
            </FieldLabel>
            <Input
              value={bookingData.roomNumber}
              onChange={(e) => updateBookingData({ roomNumber: e.target.value })}
              placeholder="e.g., 204"
              className="h-12"
            />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {t.booking.form.departureDate}
            </FieldLabel>
            <Popover open={departureCalendarOpen} onOpenChange={setDepartureCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'w-full justify-start text-left font-normal h-12',
                    !bookingData.departureDate && 'text-muted-foreground'
                  )}
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  {bookingData.departureDate ? (
                    format(bookingData.departureDate, 'MMM d, yyyy')
                  ) : (
                    t.booking.form.departureDate
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={bookingData.departureDate || undefined}
                  onSelect={(date) => {
                    if (date) {
                      updateBookingData({ departureDate: date })
                      setDepartureCalendarOpen(false)
                    }
                  }}
                  disabled={(date) =>
                    isBefore(date, today) || isBefore(maxDepartureDate, date)
                  }
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </Field>
        </FieldGroup>
      </div>

      {/* Number of Guests */}
      <FieldGroup>
        <Field>
          <FieldLabel className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            {t.booking.form.numberOfGuests}
          </FieldLabel>
          <Select
            value={bookingData.guestsCount.toString()}
            onValueChange={(value) => updateBookingData({ guestsCount: parseInt(value) })}
          >
            <SelectTrigger className="h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </FieldGroup>

      {/* Email & Phone (Optional) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup>
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {t.booking.form.email}
            </FieldLabel>
            <Input
              type="email"
              value={bookingData.email}
              onChange={(e) => updateBookingData({ email: e.target.value })}
              placeholder="guest@email.com"
              className="h-12"
            />
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {t.booking.form.phone}
            </FieldLabel>
            <Input
              type="tel"
              value={bookingData.phone}
              onChange={(e) => updateBookingData({ phone: e.target.value })}
              placeholder="+20 123 456 7890"
              className="h-12"
            />
          </Field>
        </FieldGroup>
      </div>

      {/* Special Requests */}
      <FieldGroup>
        <Field>
          <FieldLabel className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            {t.booking.form.specialRequests}
          </FieldLabel>
          <Textarea
            value={bookingData.specialRequests}
            onChange={(e) => updateBookingData({ specialRequests: e.target.value })}
            placeholder="Any dietary requirements, special occasions, seating preferences..."
            rows={3}
          />
        </Field>
      </FieldGroup>

      {/* Navigation Buttons */}
      <div className="pt-6 border-t flex gap-4">
        <Button
          variant="outline"
          className="flex-1 h-12"
          onClick={prevStep}
        >
          {t.common.previous}
        </Button>
        <Button
          className="flex-1 h-12"
          onClick={handleContinue}
        >
          {t.common.next}
        </Button>
      </div>
    </div>
  )
}
