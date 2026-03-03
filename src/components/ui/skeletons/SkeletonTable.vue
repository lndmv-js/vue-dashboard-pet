<script setup lang="ts">
interface TableConfig {
  minHeight: string
  minWidth: string
  columns: { title: string; width: string }[]
}

defineProps<{
  rows?: number
  config: TableConfig
}>()
</script>

<template>
  <div :class="config.minHeight">
    <div class="bg-white rounded-lg shadow overflow-x-auto animate-pulse">
      <table :class="['w-full table-fixed', config.minWidth]">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr>
            <th
              v-for="(col, index) in config.columns"
              :key="index"
              :class="['text-left px-6 py-3', col.width]"
            >
              <div class="h-5 flex items-center">
                <div class="h-4 bg-slate-200 rounded w-12"></div>
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="row in rows ?? 10" :key="row">
            <td class="px-6 py-4">
              <div class="flex items-center gap-3 h-[44px]">
                <div class="w-10 h-10 bg-slate-200 rounded-full shrink-0"></div>
                <div class="space-y-2">
                  <div class="h-4 bg-slate-200 rounded w-32"></div>
                  <div class="h-3 bg-slate-200 rounded w-16"></div>
                </div>
              </div>
            </td>
            <td class="px-6 py-4">
              <div class="h-4 bg-slate-200 rounded w-56"></div>
            </td>
            <td class="px-6 py-4">
              <div class="h-4 bg-slate-200 rounded w-32"></div>
            </td>
            <td class="px-6 py-4">
              <div class="space-y-2">
                <div class="h-4 bg-slate-200 rounded w-48"></div>
                <div class="h-3 bg-slate-200 rounded w-24"></div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
