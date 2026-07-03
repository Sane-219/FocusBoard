<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { name: 'Dashboard', path: '/', icon: '📊' },
  { name: 'Tasks', path: '/tasks', icon: '✅' },
  { name: 'Notes', path: '/notes', icon: '📝' },
  { name: 'Stats', path: '/stats', icon: '📈' },
  { name: 'Settings', path: '/settings', icon: '⚙️' },
]
</script>

<template>
  <nav class="sidebar">
    <div class="sidebar-header">
      <h1 class="logo">FocusBoard</h1>
      <span class="subtitle">个人效率工作台</span>
    </div>
    <ul class="nav-list">
      <li v-for="item in navItems" :key="item.path">
        <RouterLink
          :to="item.path"
          class="nav-link"
          :class="{ active: route.path === item.path }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-text">{{ item.name }}</span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.sidebar {
  width: 220px;
  background: var(--bg-sidebar);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 1.5rem 0;
  flex-shrink: 0;
}

.sidebar-header {
  padding: 0 1.5rem 1.5rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1rem;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
  margin: 0;
}

.subtitle {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  text-decoration: none;
  color: var(--text-secondary);
  font-size: 0.95rem;
  transition: all 0.15s ease;
  border-left: 3px solid transparent;
}

.nav-link:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.nav-link.active {
  background: var(--bg-active);
  color: var(--primary);
  border-left-color: var(--primary);
  font-weight: 600;
}

.nav-icon {
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .sidebar {
    width: 100%;
    flex-direction: row;
    padding: 0.5rem;
    overflow-x: auto;
  }
  .sidebar-header {
    display: none;
  }
  .nav-list {
    display: flex;
    gap: 0.25rem;
  }
  .nav-link {
    padding: 0.5rem 0.75rem;
    border-left: none;
    border-bottom: 3px solid transparent;
    flex-direction: column;
    font-size: 0.75rem;
    gap: 0.25rem;
  }
  .nav-link.active {
    border-bottom-color: var(--primary);
    border-left-color: transparent;
  }
}
</style>
