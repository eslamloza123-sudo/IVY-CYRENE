'use client'

import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import { Calendar, Search, Filter, Eye, X, Clock, User, MapPin, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import type { BookingWithDetails, Restaurant, Hotel } from '@/lib/types/database'

export default function AdminBookingsPage() {
  const { t } = useLanguageStore()
  const [bookings, setBookings] = useState<BookingWithDetails[]>([])
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedBooking, setSelectedBooking] = useState<BookingWithDetails | null>(null)
  const [cancelConfirm, setCancelConfirm] = useState<BookingWithDetails | null>(null)

  // Filters
  const [filterDate, setFilterDate] = useState<Date | undefined>()
  const [filterRestaurant, setFilterRestaurant] = useState<string>('all')
  const [filterHotel, setFilterHotel] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const fetchData = async () => {
    const supabase = createClient()

    const [bookingsRes, restaurantsRes, hotelsRes] = await Promise.all([
      supabase
        .from('bookings')
        .select('*, restaurant:restaurants(*, hotel:hotels(*)), table:tables(*)')
        .order('booking_date', { ascending: false })
        .order('booking_time', { ascending: false }),
      supabase.from('restaurants').select('*').order('name'),
      supabase.from('hotels').select('*').order('name'),
    ])

    setBookings(bookingsRes.data || [])
    setRestaurants(restaurantsRes.data || [])
    setHotels(hotelsRes.data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleCancelBooking = async () => {
    if (!cancelConfirm) return

    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('bookings')
        .update({ status: 'cancelled' })
        .eq('id', cancelConfirm.id)

      if (error) throw error

      toast.success('Booking cancelled successfully')
      setCancelConfirm(null)
      fetchData()
    } catch (error) {
      toast.error('Failed to cancel booking')
    }
  }

  // Filter bookings
  const filteredBookings = bookings.filter((booking) => {
    // Date filter
    if (filterDate && booking.booking_date !== format(filterDate, 'yyyy-MM-dd')) {
      return false
    }

    // Restaurant filter
    if (filterRestaurant !== 'all' && booking.restaurant_id !== filterRestaurant) {
      return false
    }

    // Hotel filter
    if (filterHotel !== 'all' && booking.restaurant?.hotel_id !== filterHotel) {
      return false
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        booking.guest_name.toLowerCase().includes(query) ||
        booking.room_number.toLowerCase().includes(query)
      )
    }

    return true
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-emerald-100 text-emerald-700">Confirmed</Badge>
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>
      case 'completed':
        return <Badge variant="secondary">Completed</Badge>
      case 'no_show':
        return <Badge className="bg-amber-100 text-amber-700">No Show</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t.admin.bookings.title}</h1>
        <p className="text-muted-foreground">
          View and manage all restaurant reservations
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Date Filter */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="min-w-[180px] justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  {filterDate ? format(filterDate, 'MMM d, yyyy') : t.admin.bookings.filterByDate}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={filterDate}
                  onSelect={setFilterDate}
                  initialFocus
                />
                {filterDate && (
                  <div className="p-2 border-t">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full"
                      onClick={() => setFilterDate(undefined)}
                    >
                      Clear
                    </Button>
                  </div>
                )}
              </PopoverContent>
            </Popover>

            {/* Restaurant Filter */}
            <Select value={filterRestaurant} onValueChange={setFilterRestaurant}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder={t.admin.bookings.filterByRestaurant} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.common.all}</SelectItem>
                {restaurants.map((r) => (
                  <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Hotel Filter */}
            <Select value={filterHotel} onValueChange={setFilterHotel}>
              <SelectTrigger className="w-[180px]">
                <MapPin className="h-4 w-4 mr-2" />
                <SelectValue placeholder={t.admin.bookings.filterByHotel} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.common.all}</SelectItem>
                {hotels.map((h) => (
                  <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            {filteredBookings.length} Bookings
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {Array(5).fill(0).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">{t.admin.bookings.noBookings}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Guest</TableHead>
                    <TableHead>Restaurant</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Table</TableHead>
                    <TableHead>Guests</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{booking.guest_name}</p>
                          <p className="text-sm text-muted-foreground">Room {booking.room_number}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{booking.restaurant?.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {booking.restaurant?.hotel?.name}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {format(new Date(booking.booking_date), 'MMM d, yyyy')}
                          </p>
                          <p className="text-sm text-muted-foreground">{booking.booking_time}</p>
                        </div>
                      </TableCell>
                      <TableCell>Table {booking.table?.table_number}</TableCell>
                      <TableCell>{booking.guests_count}</TableCell>
                      <TableCell>{getStatusBadge(booking.status)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setSelectedBooking(booking)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {booking.status === 'confirmed' && (
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              className="text-destructive"
                              onClick={() => setCancelConfirm(booking)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View Details Dialog */}
      <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.admin.bookings.viewDetails}</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Guest Name</p>
                  <p className="font-medium">{selectedBooking.guest_name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Room Number</p>
                  <p className="font-medium">{selectedBooking.room_number}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Restaurant</p>
                  <p className="font-medium">{selectedBooking.restaurant?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Table</p>
                  <p className="font-medium">Table {selectedBooking.table?.table_number}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">
                    {format(new Date(selectedBooking.booking_date), 'MMMM d, yyyy')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-medium">{selectedBooking.booking_time}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Guests</p>
                  <p className="font-medium">{selectedBooking.guests_count}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  {getStatusBadge(selectedBooking.status)}
                </div>
              </div>
              {selectedBooking.email && (
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedBooking.email}</p>
                </div>
              )}
              {selectedBooking.phone && (
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedBooking.phone}</p>
                </div>
              )}
              {selectedBooking.special_requests && (
                <div>
                  <p className="text-sm text-muted-foreground">Special Requests</p>
                  <p className="font-medium">{selectedBooking.special_requests}</p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedBooking(null)}>
              {t.common.close}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Confirmation Dialog */}
      <Dialog open={!!cancelConfirm} onOpenChange={() => setCancelConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.admin.bookings.cancelBooking}</DialogTitle>
          </DialogHeader>
          <p>{t.admin.bookings.cancelConfirm}</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCancelConfirm(null)}>
              {t.common.cancel}
            </Button>
            <Button variant="destructive" onClick={handleCancelBooking}>
              {t.common.confirm}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
