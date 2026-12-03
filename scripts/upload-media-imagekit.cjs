#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS script */
/**
 * Upload site media from ./public to ImageKit (server-side Upload API v1).
 *
 *   Required env: IMAGEKIT_PRIVATE_KEY
 *   Optional env: IMAGEKIT_FOLDER  (default /). Prefixed in front of each file's public/ folder.
 *                 Leave as / so https://ik.imagekit.io/<id>/generated/clips/fries.mp4 matches mediaUrl().
 *
 *   node scripts/upload-media-imagekit.cjs            uploads all content media under public/ (images and videos)
 *   node scripts/upload-media-imagekit.cjs --dry-run  lists what would be uploaded, sends nothing
 *
 * Skipped on purpose: public/brand/ (favicon, logo mark, loader), which always stays local.
 * After the first upload, local copies of content media were removed from public/; this script will
 * find nothing until those files are restored under public/ (same paths). Replacing a file can also be
 * done in the ImageKit media library. Requires IMAGEKIT_PRIVATE_KEY in the environment, never in .env.
 * Each file is uploaded with folder=dirname and fileName=basename, useUniqueFileName=false, overwriteFile=true,
 * so the ImageKit path equals the public path (plus IMAGEKIT_FOLDER if set).
 * No extra npm packages: uses Node 18+ fetch and FormData.
 */
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload';
const CONTENT_TYPES = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function joinFolder(base, relDir) {
  const parts = [...String(base ?? '/').split('/'), ...String(relDir ?? '').split('/')].filter(Boolean);
  return parts.length === 0 ? '/' : `/${parts.join('/')}`;
}

function collect() {
  const folderBase = process.env.IMAGEKIT_FOLDER ?? '/';
  return walk(PUBLIC_DIR)
    .filter((file) => {
      const rel = path.relative(PUBLIC_DIR, file).split(path.sep).join('/');
      const ext = path.extname(file).toLowerCase();
      return Boolean(CONTENT_TYPES[ext]) && !rel.startsWith('brand/');
    })
    .map((file) => {
      const key = path.relative(PUBLIC_DIR, file).split(path.sep).join('/');
      const relDir = path.posix.dirname(key);
      return {
        file,
        key,
        fileName: path.posix.basename(key),
        folder: joinFolder(folderBase, relDir === '.' ? '' : relDir),
        contentType: CONTENT_TYPES[path.extname(file).toLowerCase()],
        size: fs.statSync(file).size,
      };
    });
}

async function uploadItem(item, authorization) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    const form = new FormData();
    form.append('file', new Blob([fs.readFileSync(item.file)], { type: item.contentType }), item.fileName);
    form.append('fileName', item.fileName);
    form.append('folder', item.folder);
    form.append('useUniqueFileName', 'false');
    form.append('overwriteFile', 'true');

    const response = await fetch(UPLOAD_URL, {
      method: 'POST',
      headers: { Authorization: authorization },
      body: form,
    });

    const body = await response.text();
    if (response.ok) {
      try {
        return JSON.parse(body);
      } catch {
        throw new Error(`Upload succeeded but response was not JSON for ${item.key}`);
      }
    }

    lastError = new Error(`Upload failed for ${item.key} (${response.status}): ${body}`);
    if (![429, 500, 502, 503, 504].includes(response.status) || attempt === 4) throw lastError;
    await new Promise((resolve) => setTimeout(resolve, attempt * 1500));
  }
  throw lastError;
}

async function main() {
  const items = collect();
  if (items.length === 0) {
    console.log('Nothing to upload.');
    return;
  }

  if (dryRun) {
    for (const item of items) {
      console.log(`[dry-run] ${item.folder}/${item.fileName}  ${item.contentType}  ${item.size} bytes`);
    }
    console.log(`[dry-run] ${items.length} file(s). Nothing sent.`);
    return;
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    console.error('Missing env var: IMAGEKIT_PRIVATE_KEY');
    process.exit(1);
  }

  const authorization = `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}`;

  const urls = [];
  for (const item of items) {
    const result = await uploadItem(item, authorization);
    const url = result && result.url;
    urls.push({ key: item.key, url, filePath: result && result.filePath });
    console.log(`uploaded ${url || `${item.folder}/${item.fileName}`}`);
  }
  const outPath = '/tmp/imagekit-upload-results.json';
  fs.writeFileSync(outPath, `${JSON.stringify(urls, null, 2)}\n`);
  console.log(`Done. ${items.length} file(s) uploaded to ImageKit. Results: ${outPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
