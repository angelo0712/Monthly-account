'use strict';

const { app, BrowserWindow } = require('electron');
const path = require('node:path');

app.setName('Monthly Cash Account');

function createWindow() {
  const window = new BrowserWindow({
    width: 1400,
    height: 950,
    minWidth: 900,
    minHeight: 700,
    backgroundColor: '#f4f6f9',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.loadFile(path.join(__dirname, 'cash-account.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
