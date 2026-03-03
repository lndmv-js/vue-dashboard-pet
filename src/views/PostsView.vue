<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getPosts } from '@/api/posts'
import type { Post } from '@/types/post'
import PostCard from '@/components/cards/PostCard.vue'

const posts = ref<Post[]>([])
const loading = ref(false)
const total = ref(0)

async function fetchPosts() {
  loading.value = true
  try {
    const data = await getPosts(30)
    posts.value = data.posts
    total.value = data.total
  } catch {
    // ignore
  } finally {
    loading.value = false
  }
}

onMounted(fetchPosts)
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800">Posts</h1>
    <p class="text-sm text-gray-500">Всего {{ total }} постов</p>

    <!-- Posts list -->
    <div
      class="py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5"
    >
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </div>
  </div>
</template>
