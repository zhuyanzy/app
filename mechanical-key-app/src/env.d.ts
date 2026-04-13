/// <reference types="vite/client" />

declare global {
  interface Window {
    electronAPI?: {
      setAlwaysOnTop: (alwaysOnTop: boolean) => Promise<void>
      minimizeToTray: () => Promise<void>
      minimizeWindow: () => Promise<void>
      closeApp: () => Promise<void>
    }
  }
}

export {}
