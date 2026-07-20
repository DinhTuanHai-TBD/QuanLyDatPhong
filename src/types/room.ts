export type RoomType = 'Classroom' | 'LectureHall' | 'Lab' | number
export type RoomStatus = 'Active' | 'Maintenance' | 'Closed' | number

export interface Room {
  id: number
  name: string
  building?: string | null
  capacity: number
  roomType: RoomType
  status: RoomStatus
  imageUrl?: string | null
  mapImageUrl?: string | null
  description?: string | null
  isActive: boolean
}
