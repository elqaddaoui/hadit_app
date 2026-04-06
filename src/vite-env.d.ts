/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUNNAH_API_KEY: string
  readonly VITE_HADITH_API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
