export interface Hotel {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  created_at: string
  updated_at: string
}

export interface Restaurant {
  id: string
  hotel_id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  opening_time: string
  closing_time: string
  status: 'open' | 'closed' | 'fully_booked'
  created_at: string
  updated_at: string
  hotel?: Hotel
}

export interface RestaurantTranslation {
  id: string
  restaurant_id: string
  language: 'en' | 'ar' | 'ru' | 'it'
  name: string
  description: string | null
  created_at: string
  updated_at: string
}

export interface Table {
  id: string
  restaurant_id: string
  table_number: number
  capacity: number
  position_x: number
  position_y: number
  status: 'available' | 'reserved' | 'blocked'
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  restaurant_id: string
  table_id: string
  hotel_section: string
  guest_name: string
  room_number: string
  departure_date: string
  booking_date: string
  booking_time: string
  guests_count: number
  status: 'confirmed' | 'cancelled' | 'completed' | 'no_show'
  email: string | null
  phone: string | null
  special_requests: string | null
  created_at: string
  updated_at: string
  restaurant?: Restaurant
  table?: Table
}

export interface AvailabilityRule {
  id: string
  restaurant_id: string
  rule_type: 'blocked_date' | 'special_hours' | 'working_days'
  date: string | null
  day_of_week: number | null
  start_time: string | null
  end_time: string | null
  reason: string | null
  created_at: string
  updated_at: string
}

export interface AdminUser {
  id: string
  email: string
  password_hash: string
  name: string | null
  role: 'admin' | 'super_admin'
  created_at: string
  updated_at: string
}

export interface SiteContent {
  id: string
  key: string
  value: Record<string, unknown>
  created_at: string
  updated_at: string
}

// Extended types with relations
export interface RestaurantWithTables extends Restaurant {
  tables: Table[]
}

export interface BookingWithDetails extends Booking {
  restaurant: Restaurant
  table: Table
}

// Analytics types
export interface BookingAnalytics {
  total_bookings: number
  today_bookings: number
  week_bookings: number
  month_bookings: number
  occupancy_rate: number
  popular_restaurant: {
    id: string
    name: string
    booking_count: number
  } | null
}

export interface RestaurantAnalytics {
  restaurant_id: string
  restaurant_name: string
  total_bookings: number
  average_guests: number
  occupancy_rate: number
}

export interface TableUsageAnalytics {
  table_id: string
  table_number: number
  total_bookings: number
  usage_percentage: number
}
