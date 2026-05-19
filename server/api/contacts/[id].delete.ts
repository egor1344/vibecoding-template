export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id)) {
    throw createError({ statusCode: 400, statusMessage: 'invalid id' })
  }

  const db = useDb()
  const info = db.prepare('DELETE FROM contacts WHERE id = ?').run(id)
  return { deleted: info.changes }
})
