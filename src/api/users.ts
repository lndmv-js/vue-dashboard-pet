import { apiConfig } from './config'
import type { UsersResponse } from '@/types/user'

export async function getUsers(limit = 10, skip = 0): Promise<UsersResponse> {
  const response = await fetch(
    `${apiConfig.baseUrl}/users?limit=${limit}&skip=${skip}`
  )
  return response.json()
}