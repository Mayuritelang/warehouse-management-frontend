
export interface User {
  id: number
  username: string
  email: string
  role: 'ADMIN' | 'AUDITOR' | 'TECHNICIAN'
}

export interface LoginResponse {
  access: string
  refresh: string
  user: User
}

export interface Pallet {
  id: number
  pallet_number: string
  barcode: string
  product_name: string
  quantity: number
}

export interface WarehouseLocation {
  id: number
  code: string
  row: number
  column: number
  is_transfer_point: boolean
  is_occupied: boolean
  pallet: Pallet | null
}

export interface Shuttle {
  id: number
  identifier: string
  status: 'IDLE' | 'MOVING' | 'MAINTENANCE'
  battery_percentage: number
  created_at: string
}

export interface OccupancyHistory {
  id: number
  date: string
  occupied_count: number
  free_count: number
}
