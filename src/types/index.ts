export interface ITimezone {
  _id?: string
  id: string
  name: string
  offset: number
  createdAt?: Date
  updatedAt?: Date
}

export interface ITimeslot {
  _id?: string
  slot: Date
  createdAt?: Date
  updatedAt?: Date
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  statusCode: number
}
