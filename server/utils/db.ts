import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'

let _db: Database.Database | null = null

export function useDb() {
  if (_db) return _db

  const db = new Database(process.env.DB_FILE || 'dev.db')
  db.pragma('journal_mode = WAL')

  migrate(drizzle(db), { migrationsFolder: 'server/db/migrations' })

  _db = db
  return db
}
