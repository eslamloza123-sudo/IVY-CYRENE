import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      restaurantId,
      tableId,
      hotelSection,
      guestName,
      roomNumber,
      departureDate,
      bookingDate,
      bookingTime,
      guestsCount,
      email,
      phone,
      specialRequests,
    } = body

    // Validate required fields
    if (!restaurantId || !tableId || !guestName || !roomNumber || !bookingDate || !bookingTime) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Check if table is already booked for this date/time
    const { data: existingBooking } = await supabase
      .from('bookings')
      .select('id')
      .eq('table_id', tableId)
      .eq('booking_date', bookingDate)
      .eq('booking_time', bookingTime)
      .eq('status', 'confirmed')
      .single()

    if (existingBooking) {
      return NextResponse.json(
        { error: 'Table is already booked for this time slot' },
        { status: 409 }
      )
    }

    // Create the booking
    const { data: booking, error } = await supabase
      .from('bookings')
      .insert({
        restaurant_id: restaurantId,
        table_id: tableId,
        hotel_section: hotelSection || 'Unknown',
        guest_name: guestName,
        room_number: roomNumber,
        departure_date: departureDate,
        booking_date: bookingDate,
        booking_time: bookingTime,
        guests_count: guestsCount || 2,
        email: email || null,
        phone: phone || null,
        special_requests: specialRequests || null,
        status: 'confirmed',
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating booking:', error)
      return NextResponse.json(
        { error: 'Failed to create booking' },
        { status: 500 }
      )
    }

    // TODO: Send confirmation email via Resend if email is provided
    // if (email) {
    //   await sendBookingConfirmationEmail(booking, email)
    // }

    return NextResponse.json({ booking, success: true })
  } catch (error) {
    console.error('Booking API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const restaurantId = searchParams.get('restaurantId')
    const date = searchParams.get('date')
    const status = searchParams.get('status')

    const supabase = await createClient()

    let query = supabase
      .from('bookings')
      .select('*, restaurant:restaurants(*), table:tables(*)')
      .order('booking_date', { ascending: true })
      .order('booking_time', { ascending: true })

    if (restaurantId) {
      query = query.eq('restaurant_id', restaurantId)
    }

    if (date) {
      query = query.eq('booking_date', date)
    }

    if (status) {
      query = query.eq('status', status)
    }

    const { data: bookings, error } = await query

    if (error) {
      console.error('Error fetching bookings:', error)
      return NextResponse.json(
        { error: 'Failed to fetch bookings' },
        { status: 500 }
      )
    }

    return NextResponse.json({ bookings })
  } catch (error) {
    console.error('Bookings GET error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
