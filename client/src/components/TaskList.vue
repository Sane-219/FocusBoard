<script setup lang="ts">
import type { PropType } from 'vue'
import type { Task } from '@/types'
import TaskItem from './TaskItem.vue'

defineProps({
  tasks: { type: Array as PropType<Task[]>, required: true },
})

const emit = defineEmits<{
  toggle: [id: string]
  edit: [task: Task]
  delete: [id: string]
}>()
</script>

<template>
  <div class="task-list">
    <template v-if="tasks.length > 0">
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @toggle="emit('toggle', $event)"
        @edit="emit('edit', $event)"
        @delete="emit('delete', $event)"
      />
    </template>
    <div v-else class="empty-state">
      <div class="empty-state-icon">✅</div>
      <p>暂无任务</p>
    </div>
  </div>
</template>

<style scoped>
.task-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>
