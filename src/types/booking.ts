export type BookingStatus = 'Pending' | 'Approved' | 'Rejected' | 'Cancelled' | number

export interface Booking {
  id: number
  roomId: number
  roomName: string
  startTime: string
  endTime: string
  purpose?: string | null
  status: BookingStatus
  rejectReason?: string | null
}

export interface CreateBookingPayload {
  roomId: number
  startTime: string
  endTime: string
  purpose?: string
}
