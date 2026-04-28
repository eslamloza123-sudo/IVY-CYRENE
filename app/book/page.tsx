import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { BookingFlow } from '@/components/booking/booking-flow'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Skeleton } from '@/components/ui/skeleton'
import type { Hotel, Restaurant, Table } from '@/lib/types/database'

async function getHotels(): Promise<Hotel[]> {
  const supabase = await createClient()
  const { data } = await supabase.from('hotels').select('*').order('name')
  return data || []
}

async function getRestaurants(): Promise<Restaurant[]> {
  const supabase = await createClient()
  const { data } = await supabase.from('restaurants').select('*, hotel:hotels(*)').order('name')
  return data || []
}

async function getTables(): Promise<Table[]> {
  const supabase = await createClient()
  const { data } = await supabase.from('tables').select('*').order('table_number')
  return data || []
}

function LoadingSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Skeleton className="h-10 w-64 mb-4" />
        <Skeleton className="h-6 w-96 mb-8" />
        <div className="grid gap-4">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    </div>
  )
}

export default async function BookingPage() {
  const [hotels, restaurants, tables] = await Promise.all([
    getHotels(),
    getRestaurants(),
    getTables(),
  ])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<LoadingSkeleton />}>
          <BookingFlow
            hotels={hotels}
            restaurants={restaurants}
            tables={tables}
          />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
