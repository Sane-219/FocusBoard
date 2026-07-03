<script setup lang="ts">
import { computed, type PropType } from 'vue'

const props = defineProps({
  data: { type: Object as PropType<Record<string, number>>, required: true },
  title: { type: String, default: '' },
})

const entries = computed(() => {
  const max = Math.max(...Object.values(props.data), 1)
  return Object.entries(props.data).map(([label, value]) => ({
    label,
    value,
    percent: Math.round((value / max) * 100),
  }))
})

const colors = ['#4f46e5', '#16a34a', '#d97706', '#dc2626', '#8b5cf6', '#0891b2']
</script>

<template>
  <div class="bar-chart card">
    <h3 v-if="title" class="chart-title">{{ title }}</h3>
    <div class="chart-body">
      <div
        v-for="(entry, i) in entries"
        :key="entry.label"
        class="bar-row"
      >
        <span class="bar-label">{{ entry.label }}</span>
        <div class="bar-track">
          <div
            class="bar-fill"
            :style="{ width: entry.percent + '%', background: colors[i % colors.length] }"
          ></div>
        </div>
        <span class="bar-value">{{ entry.value }}</span>
      </div>
      <div v-if="entries.length === 0" class="empty-hint">暂无数据</div>
    </div>
  </div>
</template>

<style scoped>
.chart-title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1rem;
}
.chart-body {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.bar-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.bar-label {
  width: 80px;
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-align: right;
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bar-track {
  flex: 1;
  height: 20px;
  background: var(--bg-hover);
  border-radius: 4px;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.4s ease;
  min-width: 2px;
}
.bar-value {
  width: 32px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
  text-align: right;
  flex-shrink: 0;
}
.empty-hint {
  color: var(--text-muted);
  text-align: center;
  padding: 1rem;
}
</style>
