<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getUsers } from '@/api/users'
import type { User } from '@/types/user'
import SkeletonTable from '@/components/ui/skeletons/SkeletonTable.vue'
import Pagination from '@/components/ui/Pagination.vue'

const users = ref<User[]>([])
const loading = ref(true)
const currentPage = ref(1)
const limit = ref(10)
const total = ref(0)

const tableConfig = {
  minHeight: 'min-h-[814px]',
  minWidth: 'min-w-[1120px]',
  columns: [
    { title: 'User', width: 'w-[20%]' },
    { title: 'Email', width: 'w-[30%]' },
    { title: 'Phone', width: 'w-[20%]' },
    { title: 'Company', width: 'w-[30%]' },
  ],
}

async function loadUsers() {
  loading.value = true
  const skip = (currentPage.value - 1) * limit.value
  const data = await getUsers(limit.value, skip)
  users.value = data.users
  total.value = data.total
  loading.value = false
}

function goToPage(page: number) {
  currentPage.value = page
  loadUsers()
}

onMounted(() => {
  loadUsers()
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800 mb-6">Users</h1>

    <!-- Skeleton -->
    <SkeletonTable v-if="loading" :rows="limit" :config="tableConfig" />

    <!-- Table -->
    <template v-else>
      <div :class="tableConfig.minHeight">
        <div class="bg-white rounded-lg shadow overflow-hidden overflow-x-auto">
          <table :class="['w-full table-fixed', tableConfig.minWidth]">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th
                  v-for="column in tableConfig.columns"
                  :key="column.title"
                  :class="['text-left px-6 py-3 text-sm font-semibold text-slate-600', column.width]"
                >
                  <div class="h-5">{{ column.title }}</div>
                </th>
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
                      <p class="font-medium text-slate-800">
                        {{ user.firstName }} {{ user.lastName }}
                      </p>
                      <p class="text-sm text-slate-500">{{ user.age }} age</p>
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

		<!-- Pagination -->
		<Pagination
			:current-page="currentPage"
			:total="total"
			:per-page="limit"
			@update:current-page="goToPage"
			v-if="total > 0"
		/>
		
  </div>
</template>