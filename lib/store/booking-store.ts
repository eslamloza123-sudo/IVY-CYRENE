import { create } from 'zustand'

export interface BookingData {
  hotelId: string | null
  hotelName: string | null
  restaurantId: string | null
  restaurantName: string | null
  date: Date | null
  time: string | null
  guestName: string
  roomNumber: string
  departureDate: Date | null
  guestsCount: number
  email: string
  phone: string
  specialRequests: string
  tableId: string | null
  tableNumber: number | null
}

interface BookingState {
  currentStep: number
  bookingData: BookingData
  completedBookingId: string | null
  setStep: (step: number) => void
  nextStep: () => void
  prevStep: () => void
  updateBookingData: (data: Partial<BookingData>) => void
  setCompletedBookingId: (id: string | null) => void
  resetBooking: () => void
}

const initialBookingData: BookingData = {
  hotelId: null,
  hotelName: null,
  restaurantId: null,
  restaurantName: null,
  date: null,
  time: null,
  guestName: '',
  roomNumber: '',
  departureDate: null,
  guestsCount: 2,
  email: '',
  phone: '',
  specialRequests: '',
  tableId: null,
  tableNumber: null,
}

export const useBookingStore = create<BookingState>((set) => ({
  currentStep: 1,
  bookingData: initialBookingData,
  completedBookingId: null,
  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 4) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
  updateBookingData: (data) =>
    set((state) => ({
      bookingData: { ...state.bookingData, ...data },
    })),
  setCompletedBookingId: (id) => set({ completedBookingId: id }),
  resetBooking: () =>
    set({
      currentStep: 1,
      bookingData: initialBookingData,
      completedBookingId: null,
    }),
}))
