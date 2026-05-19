export default defineEventHandler(() => {
  const db = useDb()
  return db.prepare('SELECT * FROM contacts ORDER BY id DESC').all()
})
