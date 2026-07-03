<script setup lang="ts">
import { ref } from 'vue'
import { useSettingsStore } from '@/stores'
import { validateImportData, readJsonFile } from '@/utils'

const settingsStore = useSettingsStore()
const fileInput = ref<HTMLInputElement | null>(null)
const message = ref('')
const isError = ref(false)
const busy = ref(false)

async function handleExport() {
  busy.value = true
  try {
    await settingsStore.downloadExport()
    message.value = '数据导出成功！'
    isError.value = false
  } catch (e: any) {
    message.value = e.message || '导出失败'
    isError.value = true
  } finally {
    busy.value = false
  }
}

async function handleImport(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  const rawData = await readJsonFile(file)
  if (!rawData) {
    message.value = '文件解析失败，请确认是有效的 JSON 文件'
    isError.value = true
    input.value = ''
    return
  }

  const validated = validateImportData(rawData)
  if (!validated) {
    message.value = '数据格式无效，未找到有效的任务或笔记数据'
    isError.value = true
    input.value = ''
    return
  }

  if (!confirm(`即将导入 ${validated.tasks.length} 个任务和 ${validated.notes.length} 个笔记，现有数据将被覆盖。确认继续？`)) {
    input.value = ''
    return
  }

  busy.value = true
  try {
    await settingsStore.importData(validated)
    message.value = `成功导入 ${validated.tasks.length} 个任务和 ${validated.notes.length} 个笔记`
    isError.value = false
  } catch (e: any) {
    message.value = e.message || '导入失败'
    isError.value = true
  } finally {
    busy.value = false
    input.value = ''
  }
}

async function handleClear() {
  if (!confirm('确定要清空所有数据吗？此操作不可恢复！')) return
  if (!confirm('再次确认：清空后所有任务、笔记和设置都将丢失。')) return

  busy.value = true
  try {
    await settingsStore.clearAllData()
    message.value = '所有数据已清空'
    isError.value = false
  } catch (e: any) {
    message.value = e.message || '清空失败'
    isError.value = true
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="ie-panel">
    <div class="ie-section">
      <h3>导出数据</h3>
      <p>将所有任务、笔记和设置导出为 JSON 文件，可用于备份。</p>
      <button class="btn btn-primary" :disabled="busy" @click="handleExport">📥 导出数据</button>
    </div>

    <div class="ie-section">
      <h3>导入数据</h3>
      <p>从之前导出的 JSON 文件中恢复数据。注意：导入会覆盖当前数据。</p>
      <input
        ref="fileInput"
        type="file"
        accept=".json"
        style="display: none"
        @change="handleImport"
      />
      <button class="btn" :disabled="busy" @click="fileInput?.click()">📤 选择文件导入</button>
    </div>

    <div class="ie-section danger">
      <h3>清空数据</h3>
      <p>删除所有数据，包括任务、笔记和设置。此操作不可恢复。</p>
      <button class="btn btn-danger" :disabled="busy" @click="handleClear">⚠️ 清空所有数据</button>
    </div>

    <div v-if="message" class="ie-message" :class="{ error: isError }">
      {{ message }}
    </div>
  </div>
</template>

<style scoped>
.ie-panel {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.ie-section {
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-card);
}
.ie-section h3 {
  font-size: 1rem;
  margin-bottom: 0.4rem;
}
.ie-section p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
}
.ie-section.danger {
  border-color: var(--danger);
}
.ie-message {
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  background: var(--success-bg);
  color: var(--success);
  font-size: 0.9rem;
}
.ie-message.error {
  background: var(--danger-bg);
  color: var(--danger);
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
