const { app, BrowserWindow, screen, ipcMain } = require("electron");
const path = require("path");
const http = require("http");
const https = require("https");
const fs = require("fs");

let mainWindow = null;
let fallbackServer = null;
let isCompact = false;
let keyboardActivityHook = null;
let latestSyncRequest = 0;
let idleAlertTimeout = null;

function clearIdleAlertTopmost() {
  if (idleAlertTimeout) {
    clearTimeout(idleAlertTimeout);
    idleAlertTimeout = null;
  }
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.setAlwaysOnTop(false);
  }
}

function focusWidgetWindow() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function storeAndBroadcastAuth(payload) {
  const user = payload?.user;
  if (!payload?.token || !user || !(user.employeeId || user._id)) return;
  const normalized = {
    token: payload.token,
    user: { ...user, employeeName: user.employeeName || "" },
    type: "staff",
  };
  try {
    const authPath = path.join(app.getPath("userData"), "persisted_auth.json");
    const tempPath = `${authPath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(normalized));
    fs.renameSync(tempPath, authPath);
  } catch (error) {
    console.warn("Could not persist synced staff login:", error.message);
  }
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("auth-sync", normalized);
    focusWidgetWindow();
  }
}

function handleWidgetProtocol(rawUrl) {
  console.log("Electron received protocol URL:", rawUrl);
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "pms-widget:") return;
    if (url.hostname === "sync") {
      const syncId = url.pathname.replace(/^\/+/, "");

      console.log("Widget protocol received:", {
        hostname: url.hostname,
        syncIdLength: syncId.length,
        syncIdValid: /^[a-f0-9]{48}$/.test(syncId),
      });
      if (!/^[a-f0-9]{48}$/.test(syncId)) {
        console.error("Invalid widget sync ID");
        return;
      }
      const requestVersion = ++latestSyncRequest;
      const request = http.get(
        `https://pmsbackend.pixelmindsolutions.com/login-sync/pending/${syncId}`,
        (response) => {
          let body = "";
          response.setEncoding("utf8");
          response.on("data", (chunk) => {
            body += chunk;
          });
          response.on("end", () => {
            try {
              const result = JSON.parse(body);

              console.log("Pending sync response:", {
                statusCode: response.statusCode,
                success: result.success,
                employeeId: result.data?.user?.employeeId,
                employeeName: result.data?.user?.employeeName,
              });

              if (
                requestVersion === latestSyncRequest &&
                response.statusCode === 200 &&
                result.success
              ) {
                storeAndBroadcastAuth(result.data);
              } else {
                console.error("Pending sync was not applied:", {
                  statusCode: response.statusCode,
                  success: result.success,
                  isLatestRequest: requestVersion === latestSyncRequest,
                });
              }
            } catch (error) {
              console.warn(
                "Could not read staff login sync response:",
                error.message,
              );
            }
          });
        },
      );
      request.setTimeout(5000, () =>
        request.destroy(new Error("Login sync request timed out")),
      );
      request.on("error", (error) =>
        console.warn("Desktop staff sync failed:", error.message),
      );
      return;
    }
    focusWidgetWindow();
  } catch (_) {}
}

const MIME_TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function startFallbackServer() {
  if (fallbackServer) {
    try {
      const addr = fallbackServer.address();
      if (addr && addr.port) return Promise.resolve(addr.port);
    } catch (_) {}
  }

  return new Promise((resolve) => {
    const buildDir = path.join(__dirname, "build");
    fallbackServer = http.createServer((req, res) => {
      let reqPath;
      try {
        reqPath = decodeURIComponent(
          new URL(req.url, " https://pmsbackend.pixelmindsolutions.com/").pathname,
        );
      } catch (_) {
        res.writeHead(400);
        return res.end("Bad request");
      }

      // Resolve URL paths from the build directory (strip leading slashes first;
      // path.join can otherwise resolve differently across platforms).
      const relativePath = reqPath.replace(/^\/+/, "");
      let filePath = path.resolve(buildDir, relativePath);
      const buildRoot = path.resolve(buildDir) + path.sep;

      if (
        !filePath.startsWith(buildRoot) ||
        !fs.existsSync(filePath) ||
        fs.statSync(filePath).isDirectory()
      ) {
        filePath = path.join(buildDir, "index.html");
      }

      const ext = path.extname(filePath);
      const contentType = MIME_TYPES[ext] || "application/octet-stream";

      fs.readFile(filePath, (err, content) => {
        if (err) {
          res.writeHead(500);
          res.end("Error loading file");
        } else {
          res.writeHead(200, { "Content-Type": contentType });
          res.end(content);
        }
      });
    });

    fallbackServer.on("error", (err) => {
      console.warn("Fallback server error:", err.message);
      // Try ephemeral random port
      try {
        const srv = http.createServer((req, res) => {
          let reqPath = req.url.split("?")[0];
          let filePath = path.join(buildDir, reqPath);
          if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
            filePath = path.join(buildDir, "index.html");
          }
          const ext = path.extname(filePath);
          const contentType = MIME_TYPES[ext] || "application/octet-stream";
          fs.readFile(filePath, (_, content) => {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
          });
        });
        srv.listen(0, () => {
          resolve(srv.address().port);
        });
      } catch (_) {
        resolve(3000);
      }
    });

    // Listen on dynamic port 0 (OS allocates free port, NO EADDRINUSE conflict ever!)
    fallbackServer.listen(0, () => {
      const assignedPort = fallbackServer.address().port;
      resolve(assignedPort);
    });
  });
}

async function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;

  const windowWidth = Math.min(540, screenWidth - 20);
  const windowHeight = Math.min(420, screenHeight - 20);
  const x = Math.max(10, screenWidth - windowWidth - 25);
  const y = 25;

  mainWindow = new BrowserWindow({
    width: windowWidth,
    height: windowHeight,
    x: x,
    y: y,
    alwaysOnTop: false, // Normal Alt+Tab stacking; foreground only for an idle alert
    resizable: false, // Prevents stretching
    maximizable: false, // Disables maximize to full screen
    closable: false, // Disables closing the window so employees cannot close it
    frame: false, // Frameless floating card
    transparent: true, // Wallpaper visible around the card
    hasShadow: true,
    show: true,
    title: "PMS Staff - Attendance & Work Tracker",
    icon: path.join(__dirname, "pms_logo.ico"),
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
    },
  });

  mainWindow.once("ready-to-show", () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    }
  });

  // Block any attempt to close the window (Alt+F4, Taskbar thumbnail close, etc.)
  mainWindow.on("close", (event) => {
    event.preventDefault();
  });

  const buildIndex = path.join(__dirname, "build", "index.html");
  if (fs.existsSync(buildIndex)) {
    try {
      const port = await startFallbackServer();
      await mainWindow.loadURL(`https://crmstaff.pixelmindsolutions.com/punch-widget`);
    } catch (e) {
      console.error("Fallback server error:", e);
      mainWindow
        .loadURL("https://crmstaff.pixelmindsolutions.com/punch-widget")
        .catch(() => {});
    }
  } else {
    mainWindow
      .loadURL("https://crmstaff.pixelmindsolutions.com/punch-widget")
      .catch(async () => {
        try {
          const port = await startFallbackServer();
          await mainWindow.loadURL(`https://crmstaff.pixelmindsolutions.com/punch-widget`);
        } catch (e) {
          console.error("Fallback server error:", e);
        }
      });
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
  mainWindow.on("blur", clearIdleAlertTopmost);
}

// Single instance lock: prevent duplicate instances conflicting
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on("second-instance", (_event, commandLine) => {
    const protocolUrl = commandLine.find((value) =>
      value.startsWith("pms-widget://"),
    );
    if (protocolUrl) handleWidgetProtocol(protocolUrl);
    else focusWidgetWindow();
  });
  app.on("open-url", (event, url) => {
    event.preventDefault();
    handleWidgetProtocol(url);
  });

  // IPC Handlers for window controls
  ipcMain.on("window-minimize", () => {
    if (mainWindow) mainWindow.minimize();
  });

  ipcMain.on("window-maximize", () => {
    // Widget is intentionally fixed-size; do not maximize it to the desktop.
    focusWidgetWindow();
  });

  ipcMain.handle("get-persisted-auth", () => {
    try {
      const p = path.join(app.getPath("userData"), "persisted_auth.json");
      if (fs.existsSync(p)) {
        const payload = JSON.parse(fs.readFileSync(p, "utf8"));
        if (
          payload?.token &&
          payload?.user &&
          (payload.user.employeeId || payload.user._id)
        ) {
          const tokenParts = payload.token.split(".");
          const claims =
            tokenParts.length === 3
              ? JSON.parse(
                  Buffer.from(tokenParts[1], "base64url").toString("utf8"),
                )
              : null;
          if (claims?.exp && claims.exp * 1000 > Date.now()) return payload;
        }
        fs.rmSync(p, { force: true });
      }
    } catch (_) {}
    return null;
  });

  ipcMain.handle("clear-persisted-auth", () => {
    const authPath = path.join(app.getPath("userData"), "persisted_auth.json");
    fs.rmSync(authPath, { force: true });
    return true;
  });

  // Keep the widget on its current display and preserve its dragged position.
  // React requests different heights for normal, compact, and delay panels.
  function resizeWidget(requestedWidth, requestedHeight) {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    const bounds = mainWindow.getBounds();
    const area = screen.getDisplayMatching(bounds).workArea;
    const width = Math.min(Math.max(280, Number(requestedWidth) || 540), area.width);
    const height = Math.min(Math.max(75, Number(requestedHeight) || 420), area.height);
    mainWindow.setSize(Math.round(width), Math.round(height));
    // Clamp only if resizing would push the window beyond the visible work area.
    const next = mainWindow.getBounds();
    const x = Math.max(area.x, Math.min(next.x, area.x + area.width - next.width));
    const y = Math.max(area.y, Math.min(next.y, area.y + area.height - next.height));
    if (x !== next.x || y !== next.y) mainWindow.setPosition(x, y);
  }

  ipcMain.on("window-set-size", (_event, width, height) => {
    resizeWidget(width, height);
  });

  ipcMain.on("window-set-height", (_event, height) => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    resizeWidget(mainWindow.getBounds().width, height);
  });

  ipcMain.on("window-toggle-size", () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    isCompact = !isCompact;
    resizeWidget(540, isCompact ? 75 : 420);
  });

  // Briefly raise the idle alert without taking focus from the active app.
  ipcMain.on("window-show-idle-alert", () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    clearIdleAlertTopmost();
    mainWindow.setAlwaysOnTop(true);
    mainWindow.showInactive();
    idleAlertTimeout = setTimeout(clearIdleAlertTopmost, 5000);
  });

  ipcMain.on("window-hide-idle-alert", () => {
    clearIdleAlertTopmost();
  });

  ipcMain.on("window-close", () => {
    // Disabled: no employee is permitted to close the widget
  });

  app.whenReady().then(() => {
    if (process.platform === "win32") {
      app.setAppUserModelId("com.pixelmind.pmsstaff");

      app.setLoginItemSettings({
        openAtLogin: true,
        path: process.execPath,
      });
    }

    try {
      if (process.defaultApp) {
        if (process.argv.length >= 2) {
          app.setAsDefaultProtocolClient("pms-widget", process.execPath, [
            path.resolve(process.argv[1]),
          ]);
        }
      } else {
        app.setAsDefaultProtocolClient("pms-widget");
      }
    } catch (_) {}

    try {
      const { uIOhook } = require("uiohook-napi");
      keyboardActivityHook = uIOhook;

      let lastMouseSend = 0;

      const sendKeyboardActivity = () => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send("global-keyboard-activity");
        }
      };

      const sendMouseActivity = () => {
        const now = Date.now();

        if (now - lastMouseSend < 400) return;
        lastMouseSend = now;

        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.send("global-mouse-activity");
        }
      };

      uIOhook.on("keydown", sendKeyboardActivity);
      uIOhook.on("keyup", sendKeyboardActivity);

      uIOhook.on("mousemove", sendMouseActivity);
      uIOhook.on("mousedown", sendMouseActivity);
      uIOhook.on("mouseup", sendMouseActivity);
      uIOhook.on("wheel", sendMouseActivity);

      uIOhook.start();

      console.log("Global keyboard and mouse tracking started");
    } catch (err) {
      console.error("Global activity tracking unavailable:", err);
    }

    createWindow();
    const startupProtocolUrl = process.argv.find((value) =>
      value.startsWith("pms-widget://"),
    );
    if (startupProtocolUrl)
      setTimeout(() => handleWidgetProtocol(startupProtocolUrl), 500);

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
}

app.on("will-quit", () => {
  if (keyboardActivityHook) {
    try {
      keyboardActivityHook.stop();
    } catch (_) {}
  }
});

app.on("window-all-closed", () => {
  if (fallbackServer) {
    try {
      fallbackServer.close();
    } catch (_) {}
  }
  if (process.platform !== "darwin") {
    app.quit();
  }
});
