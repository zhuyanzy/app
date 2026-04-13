"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("electronAPI", {
  setAlwaysOnTop: (alwaysOnTop) => electron.ipcRenderer.invoke("set-always-on-top", alwaysOnTop),
  minimizeToTray: () => electron.ipcRenderer.invoke("minimize-to-tray"),
  closeApp: () => electron.ipcRenderer.invoke("close-app")
});
//# sourceMappingURL=preload.js.map
