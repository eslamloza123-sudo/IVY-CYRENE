'use client'

import { useState, useEffect } from 'react'
import { Users, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import { useBookingStore } from '@/lib/store/booking-store'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import type { Table, Booking } from '@/lib/types/database'

interface TableSelectionProps {
  tables: Table[]
}

export function TableSelection({ tables }: TableSelectionProps) {
  const { t } = useLanguageStore()
  const { bookingData, updateBookingData, nextStep, prevStep } = useBookingStore()
  const [bookedTableIds, setBookedTableIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Fetch already booked tables for the selected date/time
  useEffect(() => {
    async function fetchBookedTables() {
      if (!bookingData.date || !bookingData.time || !bookingData.restaurantId) return

      const supabase = createClient()
      const bookingDateStr = bookingData.date.toISOString().split('T')[0]

      const { data: bookings } = await supabase
        .from('bookings')
        .select('table_id')
        .eq('restaurant_id', bookingData.restaurantId)
        .eq('booking_date', bookingDateStr)
        .eq('booking_time', bookingData.time)
        .eq('status', 'confirmed')

      if (bookings) {
        setBookedTableIds(bookings.map((b: { table_id: string }) => b.table_id))
      }
      setLoading(false)
    }

    fetchBookedTables()
  }, [bookingData.date, bookingData.time, bookingData.restaurantId])

  const handleTableSelect = (table: Table) => {
    if (table.status === 'blocked' || bookedTableIds.includes(table.id)) return
    
    updateBookingData({
      tableId: table.id,
      tableNumber: table.table_number,
    })
  }

  const handleConfirmBooking = async () => {
    if (!bookingData.tableId) {
      toast.error(t.booking.errors.tableRequired)
      return
    }

    setSubmitting(true)

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          restaurantId: bookingData.restaurantId,
          tableId: bookingData.tableId,
          hotelSection: bookingData.hotelName,
          guestName: bookingData.guestName,
          roomNumber: bookingData.roomNumber,
          departureDate: bookingData.departureDate?.toISOString().split('T')[0],
          bookingDate: bookingData.date?.toISOString().split('T')[0],
          bookingTime: bookingData.time,
          guestsCount: bookingData.guestsCount,
          email: bookingData.email || null,
          phone: bookingData.phone || null,
          specialRequests: bookingData.specialRequests || null,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Booking failed')
      }

      const result = await response.json()
      
      // Move to confirmation step
      nextStep()
      
      toast.success(t.booking.confirmation.title)
    } catch (error) {
      console.error('Booking error:', error)
      toast.error(t.booking.errors.bookingFailed)
    } finally {
      setSubmitting(false)
    }
  }

  const getTableStatus = (table: Table) => {
    if (table.status === 'blocked') return 'blocked'
    if (bookedTableIds.includes(table.id)) return 'booked'
    return 'available'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center pb-6 border-b">
        <h2 className="text-xl font-semibold mb-2">{t.booking.table.selectTable}</h2>
        <p className="text-sm text-muted-foreground">
          {bookingData.guestsCount} {t.common.guests} | {bookingData.date?.toLocaleDateString()} | {bookingData.time}
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-emerald-100 border-2 border-emerald-500" />
          <span>{t.booking.table.available}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-100 border-2 border-red-400" />
          <span>{t.booking.table.booked}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-100 border-2 border-gray-300" />
          <span>{t.booking.table.blocked}</span>
        </div>
      </div>

      {/* Table Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">{t.common.loading}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4">
          {tables.map((table) => {
            const status = getTableStatus(table)
            const isSelected = bookingData.tableId === table.id
            const isAvailable = status === 'available'
            const capacityOk = table.capacity >= bookingData.guestsCount

            return (
              <button
                key={table.id}
                onClick={() => handleTableSelect(table)}
                disabled={!isAvailable || !capacityOk}
                className={cn(
                  'relative p-4 rounded-xl border-2 transition-all duration-200',
                  isSelected
                    ? 'bg-secondary/10 border-secondary ring-2 ring-secondary/30'
                    : status === 'available' && capacityOk
                    ? 'bg-emerald-50 border-emerald-200 hover:border-emerald-400 cursor-pointer'
                    : status === 'booked'
                    ? 'bg-red-50 border-red-200 cursor-not-allowed opacity-60'
                    : 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-60'
                )}
              >
                {isSelected && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-secondary-foreground" />
                  </div>
                )}
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {table.table_number}
                  </div>
                  <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    <span>{table.capacity} {t.booking.table.seats}</span>
                  </div>
                  {!capacityOk && status === 'available' && (
                    <Badge variant="secondary" className="mt-2 text-xs">
                      Too small
                    </Badge>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      )}

      {/* Selected Table Info */}
      {bookingData.tableId && (
        <div className="bg-secondary/10 rounded-lg p-4 text-center">
          <p className="text-sm font-medium">
            {t.booking.table.selectedTable}: <span className="text-secondary">Table {bookingData.tableNumber}</span>
          </p>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="pt-6 border-t flex gap-4">
        <Button
          variant="outline"
          className="flex-1 h-12"
          onClick={prevStep}
          disabled={submitting}
        >
          {t.common.previous}
        </Button>
        <Button
          className="flex-1 h-12"
          onClick={handleConfirmBooking}
          disabled={!bookingData.tableId || submitting}
        >
          {submitting ? t.common.loading : t.common.confirm}
        </Button>
      </div>
    </div>
  )
}
