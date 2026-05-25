import { defineConfig } from 'waku/config'

export default defineConfig({
  vite: {
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: {
              manualChunks(id) {
                if (id.includes('route-a-only.client')) return 'route-a-only'
                if (id.includes('route-b-only.client')) return 'route-b-only'
                if (id.includes('route-c-only.client')) return 'route-c-only'
              },
            },
          },
        },
      },
    },
  },
})
