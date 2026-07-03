<script setup lang="ts">
import { ref, watch, type PropType } from 'vue'
import type { Task, Priority } from '@/types'

const props = defineProps({
  task: { type: Object as PropType<Task | null>, default: null },
})

const emit = defineEmits<{
  submit: [data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>]
  cancel: []
}>()

const title = ref('')
const description = ref('')
const category = ref('默认')
const priority = ref<Priority>('medium')
const dueDate = ref('')

watch(
  () => props.task,
  (t) => {
    if (t) {
      title.value = t.title
      description.value = t.description
      category.value = t.category
      priority.value = t.priority
      dueDate.value = t.dueDate
    } else {
      title.value = ''
      description.value = ''
      category.value = '默认'
      priority.value = 'medium'
      dueDate.value = ''
    }
  },
  { immediate: true }
)

const error = ref('')

function handleSubmit() {
  if (!title.value.trim()) {
    error.value = '标题不能为空'
    return
  }
  error.value = ''
  emit('submit', {
    title: title.value.trim(),
    description: description.value.trim(),
    category: category.value.trim() || '默认',
    priority: priority.value,
    dueDate: dueDate.value,
    completed: props.task?.completed ?? false,
  })
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="task-form">
    <div class="form-group">
      <label class="form-label">标题 *</label>
      <input v-model="title" class="input" placeholder="输入任务标题" />
      <span v-if="error" class="form-error">{{ error }}</span>
    </div>

    <div class="form-group">
      <label class="form-label">描述</label>
      <textarea v-model="description" class="textarea" placeholder="输入任务描述"></textarea>
    </div>

    <div class="form-row">
      <div class="form-group">
        <label class="form-label">分类</label>
        <input v-model="category" class="input" placeholder="默认" />
      </div>
      <div class="form-group">
        <label class="form-label">优先级</label>
        <select v-model="priority" class="select">
          <option value="low">低</option>
          <option value="medium">中</option>
          <option value="high">高</option>
        </select>
      </div>
    </div>

    <div class="form-group">
      <label class="form-label">截止日期</label>
      <input v-model="dueDate" type="date" class="input" />
    </div>

    <div class="modal-actions">
      <button type="button" class="btn" @click="emit('cancel')">取消</button>
      <button type="submit" class="btn btn-primary">
        {{ task ? '保存修改' : '创建任务' }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.task-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.form-error {
  color: var(--danger);
  font-size: 0.8rem;
}
</style>
