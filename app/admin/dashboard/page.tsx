'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { format } from 'date-fns'
import {
  CalendarCheck,
  CalendarDays,
  TrendingUp,
  Utensils,
  ArrowRight,
  User,
  Clock,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { useLanguageStore } from '@/lib/store/language-store'
import { createClient } from '@/lib/supabase/client'
import type { BookingWithDetails } from '@/lib/types/database'

interface DashboardStats {
  totalBookings: number
  todayBookings: number
  weekBookings: number
  occupancyRate: number
  popularRestaurant: { name: string; count: number } | null
}

export default function AdminDashboardPage() {
  const { t, isRTL } = useLanguageStore()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentBookings, setRecentBookings] = useState<BookingWithDetails[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDashboardData() {
      const supabase = createClient()
      const today = new Date().toISOString().split('T')[0]
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]

      // Fetch all bookings
      const { data: allBookings } = await supabase
        .from('bookings')
        .select('*, restaurant:restaurants(*)')
        .eq('status', 'confirmed')

      // Fetch today's bookings
      const { data: todayBookings } = await supabase
        .from('bookings')
        .select('*')
        .eq('booking_date', today)
        .eq('status', 'confirmed')

      // Fetch this week's bookings
      const { data: weekBookings } = await supabase
        .from('bookings')
        .select('*')
        .gte('booking_date', weekAgo)
        .eq('status', 'confirmed')

      // Fetch recent bookings with details
      const { data: recent } = await supabase
        .from('bookings')
        .select('*, restaurant:restaurants(*), table:tables(*)')
        .eq('status', 'confirmed')
        .order('created_at', { ascending: false })
        .limit(5)

      // Calculate popular restaurant
      const restaurantCounts: Record<string, { name: string; count: number }> = {}
      allBookings?.forEach((b: { restaurant: { id: string; name: string } }) => {
        if (b.restaurant) {
          if (!restaurantCounts[b.restaurant.id]) {
            restaurantCounts[b.restaurant.id] = { name: b.restaurant.name, count: 0 }
          }
          restaurantCounts[b.restaurant.id].count++
        }
      })
      
      const popularRestaurant = Object.values(restaurantCounts).sort((a, b) => b.count - a.count)[0] || null

      // Get total tables for occupancy calculation
      const { data: tables } = await supabase.from('tables').select('id')
      const totalSlots = (tables?.length || 1) * 10 // 10 time slots per table
      const occupancyRate = todayBookings ? Math.round((todayBookings.length / totalSlots) * 100) : 0

      setStats({
        totalBookings: allBookings?.length || 0,
        todayBookings: todayBookings?.length || 0,
        weekBookings: weekBookings?.length || 0,
        occupancyRate: Math.min(occupancyRate, 100),
        popularRestaurant,
      })

      setRecentBookings(recent || [])
      setLoading(false)
    }

    fetchDashboardData()
  }, [])

  const statCards = [
    {
      title: t.admin.dashboard.totalBookings,
      value: stats?.totalBookings || 0,
      icon: CalendarCheck,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: t.admin.dashboard.todayBookings,
      value: stats?.todayBookings || 0,
      icon: CalendarDays,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
    },
    {
      title: t.admin.dashboard.occupancyRate,
      value: `${stats?.occupancyRate || 0}%`,
      icon: TrendingUp,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
    },
    {
      title: t.admin.dashboard.popularRestaurant,
      value: stats?.popularRestaurant?.name || '-',
      icon: Utensils,
      color: 'text-rose-600',
      bgColor: 'bg-rose-100',
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t.admin.dashboard.title}</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array(4)
              .fill(0)
              .map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <Skeleton className="h-12 w-12 rounded-full mb-4" />
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-8 w-16" />
                  </CardContent>
                </Card>
              ))
          : statCards.map((stat, index) => (
              <Card key={index} className="hover:shadow-luxury transition-shadow">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-full ${stat.bgColor} flex items-center justify-center mb-4`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
      </div>

      {/* Recent Bookings */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>{t.admin.dashboard.recentBookings}</CardTitle>
            <CardDescription>Latest confirmed reservations</CardDescription>
          </div>
          <Link href="/admin/dashboard/bookings">
            <Button variant="outline" size="sm">
              {t.admin.dashboard.viewAll}
              <ArrowRight className={`h-4 w-4 ${isRTL && 'rotate-180'}`} />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {Array(5).fill(0).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                </div>
              ))}
            </div>
          ) : recentBookings.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              {t.admin.bookings.noBookings}
            </p>
          ) : (
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">
                      {booking.guest_name}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <span>{booking.restaurant?.name}</span>
                      <span>•</span>
                      <span>Table {booking.table?.table_number}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {format(new Date(booking.booking_date), 'MMM d')}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 justify-end">
                      <Clock className="h-3 w-3" />
                      {booking.booking_time}
                    </p>
                  </div>
                  <Badge variant="secondary" className="hidden sm:inline-flex">
                    Room {booking.room_number}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
