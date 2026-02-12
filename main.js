const { app, BrowserWindow } = require('electron');

function createWindow () {
  const win = new BrowserWindow({
    width: 350,
    height: 500,
    frame: false,             // 去掉笨重的标题栏
    transparent: true,        // 开启透明背景
    alwaysOnTop: true,        // 始终置顶，陪你学习
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');
  win.setMenuBarVisibility(false); // 隐藏菜单栏
}

app.whenReady().then(createWindow);