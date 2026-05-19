<script setup lang="ts">
type Contact = { id: number; name: string; email: string | null; created_at: string }

const { public: { apiBase } } = useRuntimeConfig()

const { data: contacts, refresh } = await useFetch<Contact[]>(`${apiBase}/contacts`)

const form = reactive({ name: '', email: '' })
const saving = ref(false)

async function add() {
  if (!form.name.trim()) return
  saving.value = true
  try {
    await $fetch(`${apiBase}/contacts`, { method: 'POST', body: { ...form } })
    form.name = ''
    form.email = ''
    await refresh()
  } finally {
    saving.value = false
  }
}

async function remove(id: number) {
  await $fetch(`${apiBase}/contacts/${id}`, { method: 'DELETE' })
  await refresh()
}
</script>

<template>
  <main style="max-width: 560px; margin: 2rem auto; font-family: system-ui, sans-serif;">
    <h1>Contacts</h1>

    <form @submit.prevent="add" style="display: flex; gap: .5rem; margin-bottom: 1rem;">
      <input v-model="form.name" placeholder="Name" required />
      <input v-model="form.email" placeholder="Email" type="email" />
      <button :disabled="saving" type="submit">Add</button>
    </form>

    <ul v-if="contacts?.length" style="list-style: none; padding: 0;">
      <li
        v-for="c in contacts"
        :key="c.id"
        style="display: flex; justify-content: space-between; padding: .5rem 0; border-bottom: 1px solid #eee;"
      >
        <span>
          <strong>{{ c.name }}</strong>
          <span v-if="c.email" style="color: #666;"> — {{ c.email }}</span>
        </span>
        <button @click="remove(c.id)">×</button>
      </li>
    </ul>
    <p v-else style="color: #888;">No contacts yet.</p>
  </main>
</template>
