const {contextBridge,ipcRenderer}=require('electron');contextBridge.exposeInMainWorld('desk',{check:()=>ipcRenderer.send('check')});
