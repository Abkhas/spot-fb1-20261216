// Headless Chrome screenshot harness for the four required 1024x640 images.
// Usage: node tools/shoot.mjs [--port 8123] [--out screenshots]
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const argValue = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const port = Number(argValue('--port', '8123'));
const outDir = resolve(argValue('--out', 'screenshots'));
const chromePath = argValue('--chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe');
const debugPort = Number(argValue('--debug-port', '9333'));
const quality = Number(argValue('--quality', '88'));

const SHOTS = [
  { name: 'cover', file: '01_cover_hunt_lamp.jpg' },
  { name: 'codex', file: '02_codex_36_kinds.jpg' },
  { name: 'atlas', file: '03_atlas_864_plates.jpg', quality: 74 },
  { name: 'late', file: '04_late_plate_hunt.jpg' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForEndpoint(url, tries = 80) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch {
      // Chrome is still starting.
    }
    await sleep(150);
  }
  throw new Error(`Chrome DevTools endpoint did not start: ${url}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.nextId = 1;
    this.pending = new Map();
    this.ws = new WebSocket(wsUrl);
    this.ready = new Promise((resolveReady, rejectReady) => {
      this.ws.addEventListener('open', () => resolveReady());
      this.ws.addEventListener('error', (e) => rejectReady(e.error ?? new Error('websocket error')));
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve: res, reject: rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });
  }

  async send(method, params = {}) {
    await this.ready;
    const id = this.nextId++;
    return new Promise((resolveSend, rejectSend) => {
      this.pending.set(id, { resolve: resolveSend, reject: rejectSend });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // already closed
    }
  }
}

async function main() {
  mkdirSync(outDir, { recursive: true });
  const profileDir = join(tmpdir(), `clockwright-chrome-${process.pid}`);
  rmSync(profileDir, { recursive: true, force: true });

  const chrome = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profileDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--window-size=1024,640',
    '--force-device-scale-factor=1',
    '--disable-dev-shm-usage',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    'about:blank',
  ], { stdio: 'ignore' });

  try {
    const version = await waitForEndpoint(`http://127.0.0.1:${debugPort}/json/version`);
    const targets = await waitForEndpoint(`http://127.0.0.1:${debugPort}/json/list`);
    const page = targets.find((t) => t.type === 'page');
    if (!page) throw new Error('No page target in Chrome');
    const cdp = new CdpClient(page.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1024, height: 640, deviceScaleFactor: 1, mobile: false,
    });

    for (const shot of SHOTS) {
      const url = `http://127.0.0.1:${port}/?shot=${shot.name}`;
      await cdp.send('Page.navigate', { url });
      // Wait for the module to boot and the canvas to paint.
      let ready = false;
      for (let i = 0; i < 80; i++) {
        await sleep(120);
        try {
          const r = await cdp.send('Runtime.evaluate', {
            expression: 'Boolean(window.__cabinet && window.__cabinet.state && window.__cabinet.state.screen)',
            returnByValue: true,
          });
          if (r.result && r.result.value === true) {
            ready = true;
            break;
          }
        } catch {
          // navigation still settling
        }
      }
      if (!ready) throw new Error(`Game did not boot for shot ${shot.name}`);
      await sleep(350);
      await cdp.send('Runtime.evaluate', { expression: 'window.__cabinet.draw(); true', returnByValue: true });
      await sleep(150);
      const shotResult = await cdp.send('Page.captureScreenshot', {
        format: 'jpeg',
        quality: shot.quality ?? quality,
        clip: { x: 0, y: 0, width: 1024, height: 640, scale: 1 },
        captureBeyondViewport: false,
      });
      const buf = Buffer.from(shotResult.data, 'base64');
      const filePath = join(outDir, shot.file);
      writeFileSync(filePath, buf);
      console.log(`${shot.file}: ${buf.length} bytes`);
    }

    await cdp.send('Browser.close').catch(() => {});
    cdp.close();
  } finally {
    try {
      chrome.kill();
    } catch {
      // already exited
    }
    await sleep(300);
    rmSync(profileDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err.stack || String(err));
  process.exitCode = 1;
});
