const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const Store = require("electron-store").default;

const store = new Store({
    defaults: {
        volume: 20
    }
});

ipcMain.handle('settings:get', (_, key) => {
    return store.get(key);
});

ipcMain.handle('settings:set', (_, key, val) => {
    store.set(key, val);
});

function createWindow() {
    const win = new BrowserWindow({
        width: 400,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        },
        resizable: false
    });

    win.loadURL('http://localhost:3000');
    win.setMenuBarVisibility(false);
}

app.on("ready", () => {
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});