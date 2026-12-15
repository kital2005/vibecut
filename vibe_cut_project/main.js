const {app,BrowserWindow}=require('electron');
const {autoUpdater}=require('electron-updater');
app.whenReady().then(()=>{
  const w=new BrowserWindow({width:1366,height:820,backgroundColor:'#12121f',autoHideMenuBar:true,
    webPreferences:{backgroundThrottling:false}});
  w.loadFile('www/index.html');
  if(app.isPackaged) autoUpdater.checkForUpdatesAndNotify().catch(()=>{});
});
app.on('window-all-closed',()=>app.quit());
