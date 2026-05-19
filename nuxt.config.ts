export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  runtimeConfig: {
    public: {
      // Switch to Django later: set NUXT_PUBLIC_API_BASE=http://localhost:8000/api
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api',
    },
  },

  nitro: {
    experimental: {
      // allow top-level await in server routes
      asyncContext: true,
    },
  },
})
