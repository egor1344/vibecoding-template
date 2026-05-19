export default defineEventHandler(async (event) => {
  const body = await readBody<{ name?: string; email?: string }>(event)

  if (!body?.name?.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'name is required' })
  }

  const db = useDb()
  const info = db
    .prepare('INSERT INTO contacts (name, email) VALUES (?, ?)')
    .run(body.name.trim(), body.email?.trim() || null)

  return db
    .prepare('SELECT * FROM contacts WHERE id = ?')
    .get(info.lastInsertRowid)
})
