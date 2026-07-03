import db from './connection.js'

/** Initialize database tables */
export function initDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      category TEXT DEFAULT '默认',
      priority TEXT NOT NULL DEFAULT 'medium',
      dueDate TEXT DEFAULT '',
      completed INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT DEFAULT '',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
  `)

  // Insert default settings if not exist
  const now = new Date().toISOString()
  const insertSetting = db.prepare(
    'INSERT OR IGNORE INTO settings (key, value, updatedAt) VALUES (?, ?, ?)'
  )
  insertSetting.run('theme', 'light', now)
  insertSetting.run('defaultTaskCategory', '默认', now)
  insertSetting.run('version', '2.0.0', now)
}

/** Drop all tables and recreate (for testing or reset) */
export function resetDatabase(): void {
  db.exec(`
    DROP TABLE IF EXISTS tasks;
    DROP TABLE IF EXISTS notes;
    DROP TABLE IF EXISTS settings;
  `)
  initDatabase()
}
