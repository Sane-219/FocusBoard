<script setup lang="ts">
import type { PropType } from 'vue'
import type { Task } from '@/types'
import { isOverdue, formatDate } from '@/utils'

defineProps({
  task: { type: Object as PropType<Task>, required: true },
})

const emit = defineEmits<{
  toggle: [id: string]
  edit: [task: Task]
  delete: [id: string]
}>()

const priorityLabel: Record<string, string> = { low: '低', medium: '中', high: '高' }
</script>

<template>
  <div class="task-item" :class="{ completed: task.completed, overdue: isOverdue(task.dueDate, task.completed) }">
    <label class="task-check">
      <input
        type="checkbox"
        :checked="task.completed"
        @change="emit('toggle', task.id)"
      />
      <span class="checkmark"></span>
    </label>

    <div class="task-body">
      <div class="task-title-row">
        <span class="task-title" :class="{ done: task.completed }">{{ task.title }}</span>
        <span class="badge" :class="'badge-' + task.priority">{{ priorityLabel[task.priority] }}</span>
        <span v-if="isOverdue(task.dueDate, task.completed)" class="badge badge-overdue">已延期</span>
      </div>
      <p v-if="task.description" class="task-desc">{{ task.description }}</p>
      <div class="task-meta">
        <span v-if="task.category" class="meta-item">📂 {{ task.category }}</span>
        <span v-if="task.dueDate" class="meta-item">📅 {{ formatDate(task.dueDate) }}</span>
      </div>
    </div>

    <div class="task-actions">
      <button class="btn-icon" title="编辑" @click="emit('edit', task)">✏️</button>
      <button class="btn-icon" title="删除" @click="emit('delete', task.id)">🗑️</button>
    </div>
  </div>
</template>

<style scoped>
.task-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-card);
  transition: box-shadow 0.15s;
}

.task-item:hover {
  box-shadow: var(--shadow);
}

.task-item.completed {
  opacity: 0.6;
}

.task-item.overdue {
  border-left: 3px solid var(--danger);
}

.task-check {
  position: relative;
  cursor: pointer;
  margin-top: 0.15rem;
}

.task-check input {
  width: 1.15rem;
  height: 1.15rem;
  cursor: pointer;
  accent-color: var(--primary);
}

.task-body {
  flex: 1;
  min-width: 0;
}

.task-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.task-title {
  font-weight: 600;
  color: var(--text-primary);
}

.task-title.done {
  text-decoration: line-through;
  color: var(--text-muted);
}

.task-desc {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-top: 0.25rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.task-meta {
  display: flex;
  gap: 1rem;
  margin-top: 0.4rem;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.meta-item {
  white-space: nowrap;
}

.task-actions {
  display: flex;
  gap: 0.25rem;
  flex-shrink: 0;
}
</style>
