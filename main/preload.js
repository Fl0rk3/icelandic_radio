const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('settings', {
  get: (key) =>
    ipcRenderer.invoke('settings:get', key),
  set: (key, value) =>
    ipcRenderer.invoke('settings:set', key, value),
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron
})

contextBridge.exposeInMainWorld('radioApi', {
    getStations: () => ipcRenderer.invoke('get-stations')
});