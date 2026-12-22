// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Preload jendela overlay. Bentuknya meniru window.chrome.webview.postMessage
// (WebView2), jadi card.js memakai jalur yang sama untuk overlay PowerShell
// dan overlay Electron: drag, menu, expand, opacity.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('markHost', {
  postMessage: (msg) => ipcRenderer.send('overlay:message', msg),
});
