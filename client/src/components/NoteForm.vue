<script setup lang="ts">
import { ref, watch, type PropType } from 'vue'
import type { Note } from '@/types'

const props = defineProps({
  note: { type: Object as PropType<Note | null>, default: null },
})

const emit = defineEmits<{
  submit: [data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>]
  cancel: []
}>()

const title = ref('')
const content = ref('')

watch(
  () => props.note,
  (n) => {
    if (n) {
      title.value = n.title
      content.value = n.content
    } else {
      title.value = ''
      content.value = ''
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
    content: content.value,
  })
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="note-form">
    <div class="form-group">
      <label class="form-label">标题 *</label>
      <input v-model="title" class="input" placeholder="输入笔记标题" />
      <span v-if="error" class="form-error">{{ error }}</span>
    </div>

    <div class="form-group">
      <label class="form-label">
        内容
        <span class="hint">（支持 Markdown 语法）</span>
      </label>
      <textarea v-model="content" class="textarea" rows="10" placeholder="输入笔记内容..."></textarea>
    </div>

    <div class="modal-actions">
      <button type="button" class="btn" @click="emit('cancel')">取消</button>
      <button type="submit" class="btn btn-primary">
        {{ note ? '保存修改' : '创建笔记' }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.note-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.form-error {
  color: var(--danger);
  font-size: 0.8rem;
}
.hint {
  font-weight: 400;
  color: var(--text-muted);
  font-size: 0.8rem;
}
</style>
