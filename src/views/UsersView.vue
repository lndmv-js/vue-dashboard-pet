<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getUsers } from '@/api/users'
import type { User } from '@/types/user'

const users = ref<User[]>([])
const loading = ref(true)

onMounted(async () => {
  const data = await getUsers()
  users.value = data.users
  loading.value = false
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Users</h1>
    
    <p v-if="loading" class="text-slate-500">Загрузка...</p>
    
    <div v-else class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr>
            <th class="text-left px-6 py-3 text-sm font-semibold text-slate-600">User</th>
            <th class="text-left px-6 py-3 text-sm font-semibold text-slate-600">Email</th>
            <th class="text-left px-6 py-3 text-sm font-semibold text-slate-600">Phone</th>
            <th class="text-left px-6 py-3 text-sm font-semibold text-slate-600">Company</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="user in users" :key="user.id" class="hover:bg-slate-50 transition-colors">
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <img 
                  :src="user.image" 
                  :alt="user.firstName"
                  class="w-10 h-10 rounded-full"
                />
                <div>
                  <p class="font-medium text-slate-800">{{ user.firstName }} {{ user.lastName }}</p>
                  <p class="text-sm text-slate-500">{{ user.age }} лет</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 text-slate-600">{{ user.email }}</td>
            <td class="px-6 py-4 text-slate-600">{{ user.phone }}</td>
            <td class="px-6 py-4">
              <p class="text-slate-800">{{ user.company.name }}</p>
              <p class="text-sm text-slate-500">{{ user.company.title }}</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>