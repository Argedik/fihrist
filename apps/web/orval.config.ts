import { defineConfig } from 'orval'

// Contract-first client üretimi: packages/contracts/openapi.json → tipli fetch client + model'ler.
// Üretilen kod git-tracked + biome-ignore; ELLE DÜZENLENMEZ (pnpm --filter web gen:api ile yenile).
// ApiRepository üretilen MODEL tiplerini kullanır (drift-tespiti); fonksiyonlar contract-first artefakt.
export default defineConfig({
  fihrist: {
    input: '../../packages/contracts/openapi.json',
    output: {
      mode: 'split',
      target: './src/infrastructure/generated/client.ts',
      schemas: './src/infrastructure/generated/model',
      client: 'fetch',
      override: {
        mutator: { path: './src/infrastructure/api-fetch.ts', name: 'apiFetch' },
      },
    },
  },
})
