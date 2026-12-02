/**
 * Genera los PDF del CV (ES/EN) a partir del sitio ya compilado en ./dist.
 *
 * Uso:
 *   npm run cv:pdf
 *
 * Sirve el build estático en localhost y usa Chrome/Chromium en modo headless
 * para imprimir las páginas /cv/ y /en/cv/ en A4. Los PDF se guardan en
 * public/cv/ (origen) y se copian a dist/cv/ para el build actual.
 *
 * Requisitos: haber ejecutado `npm run build` antes, y tener Chrome instalado.
 * Se puede forzar la ruta del binario con la variable de entorno CHROME_PATH.
 */
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { copyFile, mkdir, readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const distDir = join(root, 'dist');
const publicCvDir = join(root, 'public', 'cv');
const distCvDir = join(distDir, 'cv');
const host = '127.0.0.1';
const port = Number(process.env.CV_PORT ?? 4323);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
};

const targets = [
  { path: '/cv/', file: 'adrian-romero-cv-es.pdf', label: 'Español' },
  { path: '/en/cv/', file: 'adrian-romero-cv-en.pdf', label: 'English' },
];

function findChrome() {
  const home = process.env.HOME ?? '';
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    home ? join(home, '.local/bin/chrome') : '',
  ].filter(Boolean);

  return candidates.find((candidate) => existsSync(candidate)) ?? null;
}

/** Servidor estático mínimo para que Chrome resuelva rutas absolutas. */
function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', `http://${host}:${port}`);
      let filePath = join(distDir, normalize(decodeURIComponent(url.pathname)));

      // Evita salir de la carpeta del build.
      if (!filePath.startsWith(distDir + sep) && filePath !== distDir) {
        res.writeHead(403).end('Forbidden');
        return;
      }

      const info = await stat(filePath).catch(() => null);
      if (!info) {
        res.writeHead(404).end('Not found');
        return;
      }
      if (info.isDirectory()) {
        filePath = join(filePath, 'index.html');
      }

      const body = await readFile(filePath);
      res.writeHead(200, {
        'Content-Type': MIME[extname(filePath)] ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(body);
    } catch (error) {
      res.writeHead(500).end(String(error));
    }
  });

  return new Promise((resolvePromise) => {
    server.listen(port, host, () => resolvePromise(server));
  });
}

function printToPdf(chrome, url, output) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(
      chrome,
      [
        '--headless',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        '--no-pdf-header-footer',
        '--run-all-compositor-stages-before-draw',
        '--virtual-time-budget=15000',
        `--print-to-pdf=${output}`,
        url,
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] }
    );

    let stderr = '';
    child.stderr.on('data', (chunk) => {
      stderr += chunk;
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (existsSync(output)) resolvePromise();
      else reject(new Error(`Chrome terminó con código ${code}.\n${stderr}`));
    });
  });
}

async function main() {
  if (!existsSync(distDir)) {
    throw new Error('No existe ./dist. Ejecuta `npm run build` antes de generar los PDF.');
  }

  const chrome = findChrome();
  if (!chrome) {
    throw new Error('No se encontró Chrome/Chromium. Define CHROME_PATH con la ruta del binario.');
  }

  await mkdir(publicCvDir, { recursive: true });
  await mkdir(distCvDir, { recursive: true });

  const server = await startServer();
  console.log(`▸ Servidor local en http://${host}:${port} (build estático)`);
  console.log(`▸ Chrome: ${chrome}`);

  try {
    for (const target of targets) {
      const output = join(publicCvDir, target.file);
      const url = `http://${host}:${port}${target.path}`;
      await printToPdf(chrome, url, output);
      await copyFile(output, join(distCvDir, target.file));
      const { size } = await stat(output);
      console.log(`✅ ${target.label}: public/cv/${target.file} (${Math.round(size / 1024)} KB)`);
    }
  } finally {
    server.close();
  }
}

main().catch((error) => {
  console.error(`\n✖ ${error.message}`);
  process.exitCode = 1;
});
