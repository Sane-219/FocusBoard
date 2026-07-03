<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSettingsStore } from '@/stores'
import PageHeader from '@/components/PageHeader.vue'
import ImportExportPanel from '@/components/ImportExportPanel.vue'

const settingsStore = useSettingsStore()
const hasLsData = ref(false)
const migrateMessage = ref('')
const migrateError = ref(false)
const migrateBusy = ref(false)

onMounted(async () => {
  await settingsStore.fetchSettings()
  hasLsData.value = settingsStore.hasLocalStorageData()
})

async function handleMigrate() {
  if (!confirm('将从 localStorage 迁移旧数据到数据库，现有数据库数据将被覆盖。确认？')) return

  migrateBusy.value = true
  try {
    const result = await settingsStore.migrateFromLocalStorage()
    if (result) {
      migrateMessage.value = `成功迁移 ${result.taskCount} 个任务和 ${result.noteCount} 个笔记`
      migrateError.value = false
      if (confirm('迁移成功！是否清除 localStorage 中的旧数据？')) {
        settingsStore.clearLocalStorageData()
        hasLsData.value = false
      }
    } else {
      migrateMessage.value = 'localStorage 中没有找到可迁移的数据'
      migrateError.value = false
    }
  } catch (e: any) {
    migrateMessage.value = e.message || '迁移失败'
    migrateError.value = true
  } finally {
    migrateBusy.value = false
  }
}
</script>

<template>
  <div>
    <PageHeader title="设置" subtitle="管理数据和应用配置" />

    <!-- Migration section -->
    <div v-if="hasLsData" class="migrate-section card">
      <h3>📦 迁移本地数据</h3>
      <p>检测到浏览器 localStorage 中有旧版 FocusBoard 数据。可以将这些数据迁移到后端数据库中。</p>
      <button class="btn btn-primary" :disabled="migrateBusy" @click="handleMigrate">
        {{ migrateBusy ? '迁移中...' : '🔄 迁移 localStorage 数据到数据库' }}
      </button>
      <div v-if="migrateMessage" class="migrate-msg" :class="{ error: migrateError }">
        {{ migrateMessage }}
      </div>
    </div>

    <ImportExportPanel />

    <div class="info-section card">
      <h3>关于 FocusBoard</h3>
      <table class="info-table">
        <tbody>
          <tr>
            <td class="label">版本</td>
            <td>{{ settingsStore.settings.version }}</td>
          </tr>
          <tr>
            <td class="label">数据存储</td>
            <td>SQLite 数据库（后端）</td>
          </tr>
          <tr>
            <td class="label">数据库文件</td>
            <td><code>server/data/focusboard.db</code></td>
          </tr>
          <tr>
            <td class="label">持久化方式</td>
            <td>通过 REST API 读写后端 SQLite 数据库</td>
          </tr>
          <tr>
            <td class="label">容错机制</td>
            <td>API 请求失败时显示错误提示，不会导致应用崩溃</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.migrate-section {
  margin-bottom: 1.5rem;
  border-color: var(--primary);
}
.migrate-section h3 {
  font-size: 1rem;
  margin-bottom: 0.4rem;
}
.migrate-section p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
}
.migrate-msg {
  margin-top: 0.75rem;
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--success-bg);
  color: var(--success);
  font-size: 0.85rem;
}
.migrate-msg.error {
  background: var(--danger-bg);
  color: var(--danger);
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.info-section {
  margin-top: 1.5rem;
}
.info-section h3 {
  font-size: 1rem;
  margin-bottom: 0.75rem;
}
.info-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
.info-table td {
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border);
}
.info-table .label {
  width: 120px;
  color: var(--text-muted);
  font-weight: 500;
}
.info-table code {
  background: var(--bg-hover);
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  font-size: 0.85em;
}
</style>
