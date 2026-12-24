const { app, BrowserWindow, ipcMain, dialog, session } = require('electron');
const path = require('path');
const Store = require("electron-store").default;
const { autoUpdater } = require('electron-updater');
const fs = require('fs');
const stations = require('../app/data/stations.json');

const isProd = app.isPackaged;
const appName = isProd ? 'Útvarp Ísland' : 'DEVELOPMENT BUILD';
app.setName(appName);

const stationsFile = path.join(app.getPath('userData'), 'stations.json');
const stationsApi = 'https://icelandic-radio-api.florke15.workers.dev/api/stations';

async function getStationsData() {
    let currentStations = null;

    if (fs.existsSync(stationsFile)){
        try {
            const localStationFile = fs.readFileSync(stationsFile, 'utf-8');
            currentStations = JSON.parse(localStationFile);
        } catch {
            currentStations = stations;
        }
    }
    try {
        const res = await fetch(stationsApi, {method: 'GET'});
        if (!res.ok) throw Error(`HTTP ${res.status}`);
        const resStations = await res.json();

        const currentRaw = JSON.stringify(currentStations);
        const responseRaw = JSON.stringify(resStations);

        if (currentRaw !== responseRaw) {
            fs.writeFileSync(stationsFile, JSON.stringify(resStations, null, 2), 'utf-8');
            return resStations;
        }
    } catch (_err){
        console.log('Problem with API: ', _err.message);
        console.log(_err);
    }

    return currentStations;
};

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

ipcMain.handle('get-stations', async () => {
    return await getStationsData();
});

autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = false;

autoUpdater.on('update-available', async (_info) => {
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

function createWindow() {
    const win = new BrowserWindow({
        width: 400,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        },
        resizable: false,
        icon: path.join(__dirname, '..', 'public', 'icon.png'),
        title: app.getName()
    });

    win.setMenuBarVisibility(false);

    if (app.isPackaged) {
        win.loadFile(path.join(app.getAppPath(), 'out', 'index.html'));
    } else {
        win.loadURL("http://localhost:3000");
        win.webContents.openDevTools({
            mode: "detach"
        });
    }

    win.on("page-title-updated", (event) => {
        event.preventDefault();
    });
}

app.whenReady().then(async () => {
    session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
        const scriptSrc = app.isPackaged
            ? "script-src 'self' 'unsafe-inline';"
            : "script-src 'self' 'unsafe-inline' 'unsafe-eval';";

        callback({
            responseHeaders: {
                ...details.responseHeaders,
                'Content-Security-Policy': [
                    "default-src 'self'; " +
                    scriptSrc + " " +
                    "style-src 'self' 'unsafe-inline'; " +
                    "img-src 'self' data: https://icelandic-radio-api.florke15.workers.dev; " +
                    "media-src 'self' https: http:; " +
                    "connect-src 'self' http://localhost:* https:;"
                ],
            },
        });
    });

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