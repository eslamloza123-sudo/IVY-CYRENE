'use client'

import { useEffect, useState } from 'react'
import { format, subDays, startOfWeek, endOfWeek } from 'date-fns'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useLanguageStore } from '@/lib/store/language-store'
import { createClient } from '@/lib/supabase/client'
import type { Booking, Restaurant, Table } from '@/lib/types/database'

const COLORS = ['#0A1626', '#C9A96E', '#123A5C', '#E8D5B5', '#1E3A5F']

interface BookingsByDate {
  date: string
  count: number
}

interface RestaurantStats {
  name: string
  bookings: number
}

interface TableStats {
  name: string
  usage: number
}

export default function AdminAnalyticsPage() {
  const { t } = useLanguageStore()
  const [loading, setLoading] = useState(true)
  const [bookingsByDate, setBookingsByDate] = useState<BookingsByDate[]>([])
  const [restaurantStats, setRestaurantStats] = useState<RestaurantStats[]>([])
  const [tableStats, setTableStats] = useState<TableStats[]>([])
  const [weeklyOccupancy, setWeeklyOccupancy] = useState<{ day: string; rate: number }[]>([])

  useEffect(() => {
    async function fetchAnalytics() {
      const supabase = createClient()

      // Fetch bookings from last 30 days
      const thirtyDaysAgo = subDays(new Date(), 30).toISOString().split('T')[0]
      
      const { data: bookings } = await supabase
        .from('bookings')
        .select('*, restaurant:restaurants(*)')
        .gte('booking_date', thirtyDaysAgo)
        .eq('status', 'confirmed')

      const { data: restaurants } = await supabase.from('restaurants').select('*')
      const { data: tables } = await supabase.from('tables').select('*')

      // Process bookings by date (last 14 days)
      const dateMap: Record<string, number> = {}
      for (let i = 13; i >= 0; i--) {
        const date = format(subDays(new Date(), i), 'MMM d')
        dateMap[date] = 0
      }
      
      bookings?.forEach((booking: Booking) => {
        const date = format(new Date(booking.booking_date), 'MMM d')
        if (dateMap[date] !== undefined) {
          dateMap[date]++
        }
      })
      
      setBookingsByDate(
        Object.entries(dateMap).map(([date, count]) => ({ date, count }))
      )

      // Process restaurant stats
      const restaurantMap: Record<string, number> = {}
      restaurants?.forEach((r: Restaurant) => {
        restaurantMap[r.name] = 0
      })
      
      bookings?.forEach((booking: Booking & { restaurant?: Restaurant }) => {
        if (booking.restaurant?.name) {
          restaurantMap[booking.restaurant.name] = (restaurantMap[booking.restaurant.name] || 0) + 1
        }
      })
      
      setRestaurantStats(
        Object.entries(restaurantMap)
          .map(([name, bookings]) => ({ name, bookings }))
          .sort((a, b) => b.bookings - a.bookings)
          .slice(0, 5)
      )

      // Process table usage
      const tableMap: Record<string, number> = {}
      tables?.forEach((t: Table) => {
        tableMap[`Table ${t.table_number}`] = 0
      })
      
      bookings?.forEach((booking: Booking) => {
        const tableId = booking.table_id
        const table = tables?.find((t: Table) => t.id === tableId)
        if (table) {
          const key = `Table ${table.table_number}`
          tableMap[key] = (tableMap[key] || 0) + 1
        }
      })
      
      const totalBookings = bookings?.length || 1
      setTableStats(
        Object.entries(tableMap)
          .map(([name, count]) => ({ name, usage: Math.round((count / totalBookings) * 100) }))
          .sort((a, b) => b.usage - a.usage)
          .slice(0, 8)
      )

      // Process weekly occupancy
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const dayMap: Record<string, number> = {}
      days.forEach((day) => (dayMap[day] = 0))
      
      bookings?.forEach((booking: Booking) => {
        const day = format(new Date(booking.booking_date), 'EEE')
        dayMap[day]++
      })
      
      const maxPerDay = Math.max(...Object.values(dayMap)) || 1
      setWeeklyOccupancy(
        days.map((day) => ({
          day,
          rate: Math.round((dayMap[day] / maxPerDay) * 100),
        }))
      )

      setLoading(false)
    }

    fetchAnalytics()
  }, [])

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-72" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array(4).fill(0).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-64 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t.admin.analytics.title}</h1>
        <p className="text-muted-foreground">
          View booking trends and restaurant performance
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bookings Over Time */}
        <Card>
          <CardHeader>
            <CardTitle>{t.admin.analytics.bookingsOverTime}</CardTitle>
            <CardDescription>Last 14 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bookingsByDate}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#C9A96E"
                    strokeWidth={2}
                    dot={{ fill: '#C9A96E' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Restaurant Popularity */}
        <Card>
          <CardHeader>
            <CardTitle>{t.admin.analytics.restaurantPopularity}</CardTitle>
            <CardDescription>Bookings by restaurant</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={restaurantStats}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="bookings"
                  >
                    {restaurantStats.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Occupancy */}
        <Card>
          <CardHeader>
            <CardTitle>{t.admin.analytics.occupancyByDay}</CardTitle>
            <CardDescription>Relative booking volume by day of week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyOccupancy}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} unit="%" />
                  <Tooltip formatter={(value) => [`${value}%`, 'Relative Volume']} />
                  <Bar dataKey="rate" fill="#0A1626" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Table Usage */}
        <Card>
          <CardHeader>
            <CardTitle>{t.admin.analytics.tableUsage}</CardTitle>
            <CardDescription>Most frequently booked tables</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tableStats} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" tick={{ fontSize: 12 }} unit="%" />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={70} />
                  <Tooltip formatter={(value) => [`${value}%`, 'Usage']} />
                  <Bar dataKey="usage" fill="#C9A96E" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
