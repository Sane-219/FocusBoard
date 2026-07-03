import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, Priority } from '@/types'
import { taskApi } from '@/api'
import { isOverdue } from '@/utils'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref<Task[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Filters
  const searchQuery = ref('')
  const filterStatus = ref<'all' | 'completed' | 'pending'>('all')
  const filterCategory = ref('')
  const filterPriority = ref<Priority | ''>('')

  // Fetch all tasks from API
  async function fetchTasks() {
    loading.value = true
    error.value = null
    try {
      tasks.value = await taskApi.fetchTasks()
    } catch (e: any) {
      error.value = e.message || '获取任务失败'
      console.error('Failed to fetch tasks:', e)
    } finally {
      loading.value = false
    }
  }

  // Computed: filtered list (client-side filtering for responsiveness)
  const filteredTasks = computed(() => {
    let list = [...tasks.value]

    // Search
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase()
      list = list.filter(
        t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
      )
    }

    // Status
    if (filterStatus.value === 'completed') {
      list = list.filter(t => t.completed)
    } else if (filterStatus.value === 'pending') {
      list = list.filter(t => !t.completed)
    }

    // Category
    if (filterCategory.value) {
      list = list.filter(t => t.category === filterCategory.value)
    }

    // Priority
    if (filterPriority.value) {
      list = list.filter(t => t.priority === filterPriority.value)
    }

    // Sort: overdue first, then by createdAt desc
    list.sort((a, b) => {
      const aOverdue = isOverdue(a.dueDate, !!a.completed) ? -1 : 0
      const bOverdue = isOverdue(b.dueDate, !!b.completed) ? -1 : 0
      if (aOverdue !== bOverdue) return aOverdue - bOverdue
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    return list
  })

  // Statistics
  const totalCount = computed(() => tasks.value.length)
  const completedCount = computed(() => tasks.value.filter(t => t.completed).length)
  const pendingCount = computed(() => tasks.value.filter(t => !t.completed).length)
  const overdueCount = computed(() => tasks.value.filter(t => isOverdue(t.dueDate, !!t.completed)).length)
  const todayTasks = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    return tasks.value.filter(t => t.dueDate === today && !t.completed)
  })
  const upcomingTasks = computed(() => {
    const now = new Date()
    const weekLater = new Date(now.getTime() + 7 * 86400000)
    return tasks.value
      .filter(t => !t.completed && t.dueDate)
      .filter(t => {
        const d = new Date(t.dueDate)
        return d >= now && d <= weekLater
      })
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
  })

  // Actions
  async function addTask(data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      const newTask = await taskApi.createTask(data)
      tasks.value.unshift(newTask)
      return newTask
    } catch (e: any) {
      error.value = e.message || '创建任务失败'
      throw e
    }
  }

  async function updateTask(id: string, data: Partial<Omit<Task, 'id' | 'createdAt'>>) {
    try {
      const updated = await taskApi.updateTask(id, data)
      const idx = tasks.value.findIndex(t => t.id === id)
      if (idx !== -1) tasks.value[idx] = updated
      return updated
    } catch (e: any) {
      error.value = e.message || '更新任务失败'
      throw e
    }
  }

  async function deleteTask(id: string) {
    try {
      await taskApi.deleteTask(id)
      tasks.value = tasks.value.filter(t => t.id !== id)
    } catch (e: any) {
      error.value = e.message || '删除任务失败'
      throw e
    }
  }

  async function toggleComplete(id: string) {
    try {
      const updated = await taskApi.toggleTask(id)
      const idx = tasks.value.findIndex(t => t.id === id)
      if (idx !== -1) tasks.value[idx] = updated
    } catch (e: any) {
      error.value = e.message || '切换状态失败'
      throw e
    }
  }

  function replaceAll(newTasks: Task[]) {
    tasks.value = newTasks
  }

  // Get unique categories
  const categories = computed(() => {
    const set = new Set(tasks.value.map(t => t.category).filter(Boolean))
    return Array.from(set).sort()
  })

  return {
    tasks,
    filteredTasks,
    loading,
    error,
    searchQuery,
    filterStatus,
    filterCategory,
    filterPriority,
    totalCount,
    completedCount,
    pendingCount,
    overdueCount,
    todayTasks,
    upcomingTasks,
    categories,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    replaceAll,
  }
})
