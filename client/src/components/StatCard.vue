<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
  icon?: string
  color?: string
}>()
</script>

<template>
  <div class="stat-card card">
    <div class="stat-icon" v-if="icon">{{ icon }}</div>
    <div class="stat-value" :style="color ? { color } : {}">{{ value }}</div>
    <div class="stat-label">{{ label }}</div>
  </div>
</template>

<style scoped>
.stat-card {
  text-align: center;
  padding: 1.25rem;
}
.stat-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}
.stat-value {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-primary);
}
.stat-label {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 0.25rem;
}
</style>
