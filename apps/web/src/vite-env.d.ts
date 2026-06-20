/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_COVER?: string
  readonly VITE_REPO_MODE?: string
  readonly VITE_API_URL?: string
  readonly VITE_API_SECRET?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
