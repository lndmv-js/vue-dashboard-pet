<script setup lang="ts">
import type { Post } from '@/types/post'
import { Icon } from '@iconify/vue'
import { computed } from 'vue'

const props = defineProps<{
  post: Post
}>()

const coverColors = [
  { bg: '1e3a5f', fg: '7eb8da' },
  { bg: '3b1f2b', fg: 'd4a0a0' },
  { bg: '1a3c34', fg: '8fbfb0' },
  { bg: '2d2438', fg: 'b8a9c9' },
  { bg: '3a2e1f', fg: 'c9b896' },
  { bg: '1f2d3d', fg: '88b0cc' },
  { bg: '2e1f2e', fg: 'c9a0c9' },
  { bg: '1d3340', fg: '7abfbf' },
]

const cover = computed(() => {
  const palette = coverColors[props.post.id % coverColors.length]
  const tag = props.post.tags[0] || 'post'
  return `https://dummyjson.com/image/600x280/${palette.bg}/${palette.fg}?text=${encodeURIComponent(tag)}&fontFamily=poppins&fontSize=18`
})
</script>

<template>
  <article
    class="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white hover:shadow-md hover:border-gray-300 transition-all duration-300"
  >
    <div class="overflow-hidden">
      <img
        :src="cover"
        :alt="post.title"
        class="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    <div class="flex flex-1 flex-col p-5">
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span
          v-for="tag in post.tags"
          :key="tag"
          class="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600"
        >
          {{ tag }}
        </span>
      </div>

      <h2
        class="text-base font-semibold text-gray-900 leading-snug group-hover:text-slate-500 transition-colors line-clamp-2"
      >
        {{ post.title }}
      </h2>

      <p class="mt-2 text-sm text-gray-400 line-clamp-2 leading-relaxed">
        {{ post.body }}
      </p>

      <div class="mt-auto" />

      <div
        class="mt-4 flex items-center gap-3.5 text-xs text-gray-400 pt-4 border-t border-gray-100"
      >
        <span class="inline-flex items-center gap-1">
          <Icon icon="heroicons:hand-thumb-up" class="text-sm" />
          {{ post.reactions.likes }}
        </span>
        <span class="inline-flex items-center gap-1">
          <Icon icon="heroicons:hand-thumb-down" class="text-sm" />
          {{ post.reactions.dislikes }}
        </span>
        <span class="inline-flex items-center gap-1">
          <Icon icon="heroicons:eye" class="text-sm" />
          {{ post.views }}
        </span>
      </div>
    </div>
  </article>
</template>
