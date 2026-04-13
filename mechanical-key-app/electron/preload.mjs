import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  setAlwaysOnTop: (alwaysOnTop) => ipcRenderer.invoke('set-always-on-top', alwaysOnTop),
  minimizeToTray: () => ipcRenderer.invoke('minimize-to-tray'),
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
  closeApp: () => ipcRenderer.invoke('close-app')
})
