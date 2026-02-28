<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { Icon } from '@iconify/vue'

const menuItems = [
  { path: '/users', name: 'Users', icon: 'heroicons:users' },
  { path: '/products', name: 'Products', icon: 'heroicons:cube' },
  { path: '/posts', name: 'Posts', icon: 'heroicons:document-text' },
]
</script>

<template>
  <div class="flex h-screen">
    <!-- Sidebar -->
    <aside class="w-64 bg-slate-100">
      <div class="p-6">
        <h1 class="text-2xl font-bold text-slate-800">Dashboard</h1>
      </div>
      
      <nav class="mt-6">
        <RouterLink
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-3 px-6 py-3 text-slate-800 hover:bg-slate-200 transition-colors"
        >
          <Icon :icon="item.icon" class="w-5 h-5" />
          <span>{{ item.name }}</span>
        </RouterLink>
      </nav>
    </aside>

    <!-- Main content -->
    <main class="flex-1 overflow-auto p-6">
      <RouterView />
    </main>
  </div>
</template>