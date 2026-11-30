import type {
  LoginResponse,
  WarehouseLocation,
  Shuttle,
  OccupancyHistory,
} from '../types/warehouse'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

export const loginUser = async (
  username: string,
  password: string
): Promise<LoginResponse> => {
  const response = await fetch(`${API_BASE_URL}/auth/login/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Invalid username or password.')
  }

  return data as LoginResponse
}

export const getWarehouseLocations = async (
  accessToken: string
): Promise<WarehouseLocation[]> => {
  const response = await fetch(`${API_BASE_URL}/warehouse/grid/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!response.ok) {
    throw new Error('Unable to load warehouse locations.')
  }

  return response.json() as Promise<WarehouseLocation[]>
}


export interface PalletLoadData {
  pallet_number: string
  barcode: string
  product_name: string
  quantity: number
  location_code: string
}

export const loadPallet = async (
  palletData: PalletLoadData,
  accessToken: string
) => {
  const response = await fetch(`${API_BASE_URL}/warehouse/load/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(palletData),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.location_code?.[0] ||
      data.detail ||
      'Unable to load pallet.'
    )
  }

  return data
}

export const unloadPallet = async (
  palletId: number,
  accessToken: string
) => {
  const response = await fetch(
    `${API_BASE_URL}/warehouse/unload/${palletId}/`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Unable to unload pallet.')
  }

  return data
}

export const getShuttles = async (
  accessToken: string
): Promise<Shuttle[]> => {
  const response = await fetch(`${API_BASE_URL}/shuttle/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!response.ok) {
    throw new Error('Unable to load shuttle information.')
  }

  return response.json() as Promise<Shuttle[]>
}

export const getOccupancyHistory = async (
  accessToken: string
): Promise<OccupancyHistory[]> => {
  const response = await fetch(
    `${API_BASE_URL}/dashboard/occupancy-history/`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )

  if (!response.ok) {
    throw new Error('Unable to load occupancy history.')
  }

  return response.json() as Promise<OccupancyHistory[]>
}