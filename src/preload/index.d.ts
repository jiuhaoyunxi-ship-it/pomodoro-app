import type { Api } from '../renderer/types'

declare global {
  interface Window {
    api: Api
  }
}
