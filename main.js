const win = new BrowserWindow({
  width: 350,
  height: 500,
  frame: false,
  transparent: true,
  resizable: false,    // 这行要写在这里，而不是敲在黑色的 CMD 窗口里！
  alwaysOnTop: true,
  webPreferences: {
    nodeIntegration: true,
    contextIsolation: false
  }
});