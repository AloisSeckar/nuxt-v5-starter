// Nuxt project configuration like modules or runtime variables goes here
// https://nuxt.com/docs/5.x/api/nuxt-config
export default defineNuxtConfig({
  // include eslint module
  modules: [
    '@nuxt/eslint',
  ],

  // avoid unexpected changes in background modules
  compatibilityDate: '2026-12-18',

  // simple eslint config
  eslint: {
    config: {
      stylistic: true,
    },
  },
})
