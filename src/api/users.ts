import { apiConfig } from './config'
import type { UsersResponse } from '@/types/user'

export async function getUsers(): Promise<UsersResponse> {
  const response = await fetch(`${apiConfig.baseUrl}/users`)
  return response.json()
}
