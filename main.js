const { app, BrowserWindow, Menu, ipcMain, dialog, shell } = require('electron');
const fs = require('fs'),
  path = require('path');
const file = (d) => path.join(d, 'psm-sync.json');
ipcMain.handle(
  'pick',
  async () =>
    (await dialog.showOpenDialog({ properties: ['openDirectory', 'createDirectory'] }))
      .filePaths[0] || null,
);
ipcMain.handle('read', (e, d) => {
  fs.accessSync(d);
  return fs.existsSync(file(d)) ? fs.readFileSync(file(d), 'utf8') : '';
});
ipcMain.handle('write', (e, d, s) => {
  fs.writeFileSync(file(d) + '.tmp', s);
  fs.renameSync(file(d) + '.tmp', file(d));
});
const rings = path.join(__dirname, 'ringtones');
ipcMain.handle('rings', () =>
  fs.existsSync(rings) ? fs.readdirSync(rings).filter((n) => /\.(mp3|wav|ogg)$/i.test(n)) : [],
);
ipcMain.handle('openRings', () => shell.openPath(rings));
app.setAppUserModelId('PSM');
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      backgroundThrottling: false,
      autoplayPolicy: 'no-user-gesture-required',
    },
  }).loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
