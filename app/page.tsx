import { createClient } from '@/lib/supabase/server'
import { HomeContent } from '@/components/home/home-content'
import type { Hotel } from '@/lib/types/database'

async function getHotels(): Promise<Hotel[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('hotels')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching hotels:', error)
    return []
  }

  return data || []
}

export default async function HomePage() {
  const hotels = await getHotels()

  return <HomeContent hotels={hotels} />
}
