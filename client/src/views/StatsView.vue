<script setup lang="ts">
import { computed } from 'vue'
import { useTaskStore } from '@/stores'
import { calcCompletionRate, countByCategory, countByPriority } from '@/utils'
import PageHeader from '@/components/PageHeader.vue'
import StatCard from '@/components/StatCard.vue'
import SimpleBarChart from '@/components/SimpleBarChart.vue'

const taskStore = useTaskStore()

const completionRate = computed(() => calcCompletionRate(taskStore.tasks))
const categoryData = computed(() => countByCategory(taskStore.tasks))
const priorityData = computed(() => countByPriority(taskStore.tasks))

const priorityLabels: Record<string, string> = { low: '低优先级', medium: '中优先级', high: '高优先级' }
const priorityDataLabeled = computed(() => {
  const raw = priorityData.value
  return {
    '高优先级': raw.high,
    '中优先级': raw.medium,
    '低优先级': raw.low,
  }
})
</script>

<template>
  <div>
    <PageHeader title="数据统计" subtitle="查看任务完成情况和分布" />

    <div class="stat-grid">
      <StatCard label="任务总数" :value="taskStore.totalCount" icon="📋" />
      <StatCard label="已完成" :value="taskStore.completedCount" icon="✅" color="var(--success)" />
      <StatCard label="未完成" :value="taskStore.pendingCount" icon="⏳" />
      <StatCard label="已延期" :value="taskStore.overdueCount" icon="⚠️" color="var(--danger)" />
      <StatCard label="完成率" :value="completionRate + '%'" icon="📊" color="var(--primary)" />
    </div>

    <div class="charts-grid">
      <SimpleBarChart :data="categoryData" title="📂 分类分布" />
      <SimpleBarChart :data="priorityDataLabeled" title="🏷️ 优先级分布" />
    </div>
  </div>
</template>

<style scoped>
.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1rem;
}
</style>
