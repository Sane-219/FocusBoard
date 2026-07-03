import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import request from 'supertest'
import app from '../src/app.js'
import { initDatabase, resetDatabase } from '../src/db/init.js'

// Initialize DB for tests
beforeAll(() => {
  initDatabase()
})

afterAll(() => {
  resetDatabase()
})

describe('Health Check', () => {
  it('GET /api/health returns success', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.message).toContain('FocusBoard')
  })
})

describe('Tasks API', () => {
  let taskId: string

  it('POST /api/tasks creates a task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Test Task', priority: 'high', category: '工作' })
    expect(res.status).toBe(201)
    expect(res.body.success).toBe(true)
    expect(res.body.data.title).toBe('Test Task')
    expect(res.body.data.priority).toBe('high')
    taskId = res.body.data.id
  })

  it('POST /api/tasks rejects empty title', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: '' })
    expect(res.status).toBe(400)
  })

  it('GET /api/tasks returns task list', async () => {
    const res = await request(app).get('/api/tasks')
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(Array.isArray(res.body.data)).toBe(true)
    expect(res.body.data.length).toBeGreaterThan(0)
  })

  it('GET /api/tasks/:id returns single task', async () => {
    const res = await request(app).get(`/api/tasks/${taskId}`)
    expect(res.status).toBe(200)
    expect(res.body.data.id).toBe(taskId)
  })

  it('GET /api/tasks/:id returns 404 for nonexistent', async () => {
    const res = await request(app).get('/api/tasks/nonexistent')
    expect(res.status).toBe(404)
  })

  it('PUT /api/tasks/:id updates a task', async () => {
    const res = await request(app)
      .put(`/api/tasks/${taskId}`)
      .send({ title: 'Updated Task', completed: true })
    expect(res.status).toBe(200)
    expect(res.body.data.title).toBe('Updated Task')
  })

  it('PATCH /api/tasks/:id/toggle toggles completed', async () => {
    const res = await request(app).patch(`/api/tasks/${taskId}/toggle`)
    expect(res.status).toBe(200)
    // Was completed=true, now should be false (0)
    expect(res.body.data.completed).toBe(0)
  })

  it('DELETE /api/tasks/:id deletes a task', async () => {
    const res = await request(app).delete(`/api/tasks/${taskId}`)
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)

    // Verify it's gone
    const check = await request(app).get(`/api/tasks/${taskId}`)
    expect(check.status).toBe(404)
  })
})

describe('Notes API', () => {
  let noteId: string

  it('POST /api/notes creates a note', async () => {
    const res = await request(app)
      .post('/api/notes')
      .send({ title: 'Test Note', content: 'Hello world' })
    expect(res.status).toBe(201)
    expect(res.body.data.title).toBe('Test Note')
    noteId = res.body.data.id
  })

  it('POST /api/notes rejects empty title', async () => {
    const res = await request(app)
      .post('/api/notes')
      .send({ title: '' })
    expect(res.status).toBe(400)
  })

  it('GET /api/notes returns note list', async () => {
    const res = await request(app).get('/api/notes')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)
  })

  it('PUT /api/notes/:id updates a note', async () => {
    const res = await request(app)
      .put(`/api/notes/${noteId}`)
      .send({ title: 'Updated Note' })
    expect(res.status).toBe(200)
    expect(res.body.data.title).toBe('Updated Note')
  })

  it('DELETE /api/notes/:id deletes a note', async () => {
    const res = await request(app).delete(`/api/notes/${noteId}`)
    expect(res.status).toBe(200)
  })
})

describe('Settings API', () => {
  it('GET /api/settings returns all settings', async () => {
    const res = await request(app).get('/api/settings')
    expect(res.status).toBe(200)
    expect(res.body.data).toHaveProperty('theme')
    expect(res.body.data).toHaveProperty('version')
  })

  it('PUT /api/settings/:key updates a setting', async () => {
    const res = await request(app)
      .put('/api/settings/theme')
      .send({ value: 'dark' })
    expect(res.status).toBe(200)
    expect(res.body.data.value).toBe('dark')
  })

  it('GET /api/settings/:key returns single setting', async () => {
    const res = await request(app).get('/api/settings/theme')
    expect(res.status).toBe(200)
    expect(res.body.data.value).toBe('dark')
  })
})

describe('Import/Export API', () => {
  it('GET /api/export exports all data', async () => {
    const res = await request(app).get('/api/export')
    expect(res.status).toBe(200)
    expect(res.body.data).toHaveProperty('tasks')
    expect(res.body.data).toHaveProperty('notes')
    expect(res.body.data).toHaveProperty('settings')
    expect(Array.isArray(res.body.data.tasks)).toBe(true)
  })

  it('POST /api/import imports data', async () => {
    const res = await request(app)
      .post('/api/import')
      .send({
        tasks: [{ id: 't1', title: 'Imported Task', priority: 'low', completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }],
        notes: [{ id: 'n1', title: 'Imported Note', content: 'content', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }],
        settings: { theme: 'light', defaultTaskCategory: '默认', version: '2.0.0' },
      })
    expect(res.status).toBe(200)
    expect(res.body.data.taskCount).toBe(1)
    expect(res.body.data.noteCount).toBe(1)
  })

  it('POST /api/import rejects invalid data', async () => {
    const res = await request(app)
      .post('/api/import')
      .send({ tasks: 'not an array' })
    expect(res.status).toBe(400)
  })

  it('DELETE /api/data clears all data', async () => {
    const res = await request(app).delete('/api/data')
    expect(res.status).toBe(200)

    // Verify data is cleared
    const tasks = await request(app).get('/api/tasks')
    expect(tasks.body.data.length).toBe(0)
  })
})
