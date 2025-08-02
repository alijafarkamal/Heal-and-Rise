/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OPEN_ROUTER_API_KEY: string
  readonly VITE_MURF_API_KEY: string
  readonly VITE_MURF_VOICE_ID: string
  readonly VITE_MURF_STYLE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
