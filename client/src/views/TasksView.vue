<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTaskStore } from '@/stores'
import type { Task } from '@/types'
import PageHeader from '@/components/PageHeader.vue'
import TaskFilters from '@/components/TaskFilters.vue'
import TaskList from '@/components/TaskList.vue'
import TaskForm from '@/components/TaskForm.vue'

const taskStore = useTaskStore()

const showForm = ref(false)
const editingTask = ref<Task | null>(null)

onMounted(() => {
  if (taskStore.tasks.length === 0) taskStore.fetchTasks()
})

function openCreate() {
  editingTask.value = null
  showForm.value = true
}

function openEdit(task: Task) {
  editingTask.value = task
  showForm.value = true
}

async function handleSubmit(data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) {
  try {
    if (editingTask.value) {
      await taskStore.updateTask(editingTask.value.id, data)
    } else {
      await taskStore.addTask(data)
    }
    showForm.value = false
    editingTask.value = null
  } catch { /* error handled in store */ }
}

async function handleDelete(id: string) {
  if (!confirm('确定删除此任务？')) return
  await taskStore.deleteTask(id)
}

async function handleToggle(id: string) {
  await taskStore.toggleComplete(id)
}
</script>

<template>
  <div>
    <PageHeader title="任务管理" subtitle="管理你的所有任务">
      <button class="btn btn-primary" @click="openCreate">+ 新建任务</button>
    </PageHeader>

    <TaskFilters
      v-model:searchQuery="taskStore.searchQuery"
      v-model:filterStatus="taskStore.filterStatus"
      v-model:filterCategory="taskStore.filterCategory"
      v-model:filterPriority="taskStore.filterPriority"
      :categories="taskStore.categories"
    />

    <TaskList
      :tasks="taskStore.filteredTasks"
      @toggle="handleToggle"
      @edit="openEdit"
      @delete="handleDelete"
    />

    <!-- Modal -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title">{{ editingTask ? '编辑任务' : '新建任务' }}</h3>
          <button class="modal-close" @click="showForm = false">&times;</button>
        </div>
        <TaskForm :task="editingTask" @submit="handleSubmit" @cancel="showForm = false" />
      </div>
    </div>
  </div>
</template>
