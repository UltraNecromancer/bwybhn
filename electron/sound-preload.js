// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Preload for the hidden alarm-sound window. Only play/stop messages pass through.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('markSound', {
  onPlay: (fn) => ipcRenderer.on('sound:play', (_e, msg) => fn(msg)),
  onStop: (fn) => ipcRenderer.on('sound:stop', () => fn()),
});
