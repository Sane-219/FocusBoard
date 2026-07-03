import axios from 'axios'

const http = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Normalize SQLite integer booleans to JS booleans
function normalizeTask(task: any): any {
  if (task && typeof task.completed === 'number') {
    task.completed = task.completed === 1
  }
  return task
}

function normalizeResponse(data: any): any {
  if (Array.isArray(data)) {
    return data.map(normalizeTask)
  }
  if (data && typeof data === 'object') {
    // Single task or export data with tasks array
    if (data.tasks) data.tasks = data.tasks.map(normalizeTask)
    if ('completed' in data) return normalizeTask(data)
  }
  return data
}

// Response interceptor: extract data from standard response format
http.interceptors.response.use(
  (response) => {
    const body = response.data
    if (body && body.success) {
      return normalizeResponse(body.data)
    }
    return normalizeResponse(body)
  },
  (error) => {
    const message = error.response?.data?.error || error.message || '网络请求失败'
    return Promise.reject(new Error(message))
  }
)

export default http
