const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('psm', {
  rings: () => ipcRenderer.invoke('rings'),
  openRings: () => ipcRenderer.invoke('openRings'),
  pick: () => ipcRenderer.invoke('pick'),
  read: (d) => ipcRenderer.invoke('read', d),
  write: (d, s) => ipcRenderer.invoke('write', d, s),
});
