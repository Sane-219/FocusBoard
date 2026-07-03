<script setup lang="ts">
import type { PropType } from 'vue'
import type { Priority } from '@/types'

defineProps({
  categories: { type: Array as PropType<string[]>, required: true },
  searchQuery: { type: String, required: true },
  filterStatus: { type: String as PropType<'all' | 'completed' | 'pending'>, required: true },
  filterCategory: { type: String, required: true },
  filterPriority: { type: String as PropType<Priority | ''>, required: true },
})

const emit = defineEmits<{
  'update:searchQuery': [value: string]
  'update:filterStatus': [value: 'all' | 'completed' | 'pending']
  'update:filterCategory': [value: string]
  'update:filterPriority': [value: Priority | '']
}>()
</script>

<template>
  <div class="task-filters">
    <div class="search-bar">
      <span class="search-icon">🔍</span>
      <input
        :value="searchQuery"
        @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
        class="input"
        placeholder="搜索任务..."
      />
    </div>

    <select
      :value="filterStatus"
      @change="emit('update:filterStatus', ($event.target as HTMLSelectElement).value as any)"
      class="select filter-select"
    >
      <option value="all">全部状态</option>
      <option value="pending">未完成</option>
      <option value="completed">已完成</option>
    </select>

    <select
      :value="filterCategory"
      @change="emit('update:filterCategory', ($event.target as HTMLSelectElement).value)"
      class="select filter-select"
    >
      <option value="">全部分类</option>
      <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
    </select>

    <select
      :value="filterPriority"
      @change="emit('update:filterPriority', ($event.target as HTMLSelectElement).value as any)"
      class="select filter-select"
    >
      <option value="">全部优先级</option>
      <option value="low">低</option>
      <option value="medium">中</option>
      <option value="high">高</option>
    </select>
  </div>
</template>

<style scoped>
.task-filters {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.task-filters .search-bar {
  flex: 1;
  min-width: 200px;
}

.filter-select {
  width: auto;
  min-width: 120px;
}
</style>
