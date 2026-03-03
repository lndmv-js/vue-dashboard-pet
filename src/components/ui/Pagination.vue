<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'

interface Props {
  currentPage: number
  total: number
  perPage?: number
  showInfo?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  perPage: 10,
  showInfo: true,
})

const emit = defineEmits<{
  'update:currentPage': [page: number]
}>()

const totalPages = computed(() => Math.ceil(props.total / props.perPage))

const visiblePages = computed(() => {
  // Если меньше или равно 5, не показываем точки
  if (totalPages.value <= 5) return Array.from({ length: totalPages.value }, (_, i) => i + 1)

  // Иначе логика вычисления точек
  const start = Math.max(1, Math.min(props.currentPage - 1, totalPages.value - 3))
  const pages: (number | '...')[] = Array.from({ length: 4 }, (_, i) => start + i)

  // Куда вставлять точки
  // Окно в конце: 1 … 17 18 19 20
  // Окно не в конце: 1 2 3 4 … 20
  start + 3 >= totalPages.value ? pages.unshift(1, '...') : pages.push('...', totalPages.value)

  return pages
})

function goToPage(page: number) {
  if (page >= 1 && page <= totalPages.value && page !== props.currentPage) {
    emit('update:currentPage', page)
  }
}
</script>

<template>
  <div class="flex items-center justify-between mt-4">
    <p class="text-sm text-slate-500" v-if="showInfo">
      Показано {{ (currentPage - 1) * perPage + 1 }}–{{ Math.min(currentPage * perPage, total) }} из
      {{ total }}
    </p>

    <div class="flex gap-2">
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        class="w-9 h-9 flex justify-center items-center rounded border border-slate-300 text-slate-600 hover:bg-slate-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon icon="heroicons:chevron-left-solid" />
      </button>

      <template v-for="(page, index) in visiblePages" :key="index">
        <span v-if="page === '...'" class="px-3 py-1 text-slate-400 select-none"> … </span>

        <button
          v-else
          @click="goToPage(page)"
          :class="[
            'w-9 h-9 rounded border cursor-pointer transition-colors',
            page === currentPage
              ? 'bg-slate-800 text-white border-slate-800'
              : 'border-slate-300 text-slate-600 hover:bg-slate-100',
          ]"
        >
          {{ page }}
        </button>
      </template>

      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="w-9 h-9 flex justify-center items-center rounded border border-slate-300 text-slate-600 hover:bg-slate-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon icon="heroicons:chevron-right-solid" />
      </button>
    </div>
  </div>
</template>
