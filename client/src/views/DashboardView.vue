<script setup lang="ts">
import { onMounted } from 'vue'
import { useTaskStore, useNoteStore } from '@/stores'
import PageHeader from '@/components/PageHeader.vue'
import StatCard from '@/components/StatCard.vue'
import { isOverdue, formatDate } from '@/utils'

const taskStore = useTaskStore()
const noteStore = useNoteStore()

onMounted(() => {
  if (taskStore.tasks.length === 0) taskStore.fetchTasks()
  if (noteStore.notes.length === 0) noteStore.fetchNotes()
})
</script>

<template>
  <div>
    <PageHeader title="仪表盘" subtitle="概览今日任务和最近动态" />

    <!-- Stats overview -->
    <div class="stat-grid">
      <StatCard label="任务总数" :value="taskStore.totalCount" icon="📋" />
      <StatCard label="已完成" :value="taskStore.completedCount" icon="✅" color="var(--success)" />
      <StatCard label="进行中" :value="taskStore.pendingCount" icon="⏳" color="var(--primary)" />
      <StatCard label="已延期" :value="taskStore.overdueCount" icon="⚠️" color="var(--danger)" />
    </div>

    <!-- Today's tasks -->
    <div class="section">
      <h3 class="section-title">📌 今日任务</h3>
      <div v-if="taskStore.todayTasks.length" class="task-stack">
        <div v-for="t in taskStore.todayTasks" :key="t.id" class="mini-task">
          <span class="mini-check" :class="{ done: t.completed }">
            {{ t.completed ? '☑️' : '⬜' }}
          </span>
          <span class="mini-title">{{ t.title }}</span>
          <span class="badge" :class="'badge-' + t.priority">
            {{ t.priority === 'high' ? '高' : t.priority === 'medium' ? '中' : '低' }}
          </span>
        </div>
      </div>
      <div v-else class="empty-hint">今日暂无任务 🎉</div>
    </div>

    <!-- Upcoming tasks -->
    <div class="section">
      <h3 class="section-title">📅 即将到期（7天内）</h3>
      <div v-if="taskStore.upcomingTasks.length" class="task-stack">
        <div v-for="t in taskStore.upcomingTasks" :key="t.id" class="mini-task">
          <span class="mini-check">{{ t.completed ? '☑️' : '⬜' }}</span>
          <span class="mini-title">{{ t.title }}</span>
          <span class="mini-date" :class="{ overdue: isOverdue(t.dueDate, !!t.completed) }">
            {{ formatDate(t.dueDate) }}
            {{ isOverdue(t.dueDate, !!t.completed) ? '(已延期)' : '' }}
          </span>
        </div>
      </div>
      <div v-else class="empty-hint">近期无到期任务</div>
    </div>

    <!-- Recent notes -->
    <div class="section">
      <h3 class="section-title">📝 最近笔记</h3>
      <div v-if="noteStore.recentNotes.length" class="note-stack">
        <div v-for="n in noteStore.recentNotes" :key="n.id" class="mini-note">
          <span class="mini-note-title">{{ n.title }}</span>
          <span class="mini-note-date">{{ formatDate(n.createdAt) }}</span>
        </div>
      </div>
      <div v-else class="empty-hint">暂无笔记</div>
    </div>
  </div>
</template>

<style scoped>
.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.section {
  margin-bottom: 2rem;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: var(--text-primary);
}

.task-stack, .note-stack {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mini-task, .mini-note {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}

.mini-title {
  flex: 1;
  font-size: 0.9rem;
}

.mini-check.done {
  opacity: 0.5;
}

.mini-date {
  font-size: 0.8rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.mini-date.overdue {
  color: var(--danger);
  font-weight: 600;
}

.mini-note {
  justify-content: space-between;
}

.mini-note-title {
  font-size: 0.9rem;
  font-weight: 500;
}

.mini-note-date {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.empty-hint {
  color: var(--text-muted);
  font-size: 0.9rem;
  padding: 1rem 0;
}
</style>
