const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const Store = require("electron-store").default;
const { autoUpdater } = require('electron-updater');

const store = new Store({
    defaults: {
        volume: 20
    }
});

autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = false;

ipcMain.handle('settings:get', (_, key) => {
    return store.get(key);
});

ipcMain.handle('settings:set', (_, key, val) => {
    store.set(key, val);
});

autoUpdater.on('update-available', async (info) => {
    const { response } = await dialog.showMessageBox({
        type: 'info',
        title: 'Update available',
        message: 'Útvarp Ísland ${info.version} is available.',
        buttons: ['Update', 'Not now'],
        defaultId: 0,
        cancelId: 1
    });

    if (response == 0){
        autoUpdater.downloadUpdate().catch(console.error);
    }
});

autoUpdater.on('update-downloaded', async () => {
    const { response } = await dialog.showMessageBox({
        type: 'info',
        title: 'Update ready',
        message: 'The update has been downloaded.',
        detail: 'Restart the application to install it?',
        buttons: ['Install now', 'Not now'],
        defaultId: 0,
        cancelId: 1
    });

    if (response == 0) {
        autoUpdater.quitAndInstall();
    }
});

autoUpdater.on('error', (error) => {
    console.error('Update error:', error);

    dialog.showMessageBox({
        type: 'error',
        title: 'Update error',
        message: 'Unable to check, download or install the update.',
        detail: 'Please try again later.'
    }).catch(console.error);
});

autoUpdater.on('error', (error) => {
    console.error('Update error: ', error);
});

function createWindow() {
    const win = new BrowserWindow({
        width: 400,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        },
        resizable: false,
        icon: path.join(__dirname, '..', 'public', 'icon.png')
    });

    win.setMenuBarVisibility(false);
    if (app.isPackaged) {
        win.loadFile(path.join(app.getAppPath(), 'out', 'index.html'));
    } else {
        win.loadURL("https://localhost:3000");
    }
}

app.on("ready", () => {
    createWindow();

    if (app.isPackaged) {
        autoUpdater.checkForUpdates().catch(console.error);
    }
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});