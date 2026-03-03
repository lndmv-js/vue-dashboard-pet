import { apiConfig } from './config'
import type { PostsResponse } from '@/types/post'

export async function getPosts(limit = 10, skip = 0): Promise<PostsResponse> {
  const response = await fetch(`${apiConfig.baseUrl}/posts?limit=${limit}&skip=${skip}`)
  return response.json()
}
