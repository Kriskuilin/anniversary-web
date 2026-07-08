import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const MATERIALS_DIR = path.normalize('F:/奎林_Kris/俩人网站素材库');

// In-memory thumbnail cache: key = "filename?thumb" → { data: Buffer, contentType: string }
const thumbCache = new Map();
const THUMB_WIDTH = 400;
const CACHE_MAX = 300;

function setCache(key, value) {
  if (thumbCache.size >= CACHE_MAX) {
    // Evict oldest entry
    const first = thumbCache.keys().next().value;
    thumbCache.delete(first);
  }
  thumbCache.set(key, value);
}

// Custom plugin to serve materials folder with optional thumbnail generation
function materialsServer() {
  return {
    name: 'materials-server',
    configureServer(server) {
      server.middlewares.use('/materials', async (req, res) => {
        const url = new URL(req.url, 'http://localhost');
        const filename = decodeURIComponent(url.pathname.slice(1)); // remove leading /
        const wantThumb = url.searchParams.has('thumb');

        // Normalize to prevent directory traversal
        const safeName = path.normalize(filename).replace(/^(\.\.[\/\\])+/, '');
        const filePath = path.join(MATERIALS_DIR, safeName);

        // Security: prevent directory traversal
        if (!path.normalize(filePath).startsWith(MATERIALS_DIR)) {
          res.statusCode = 403;
          res.end('Forbidden');
          return;
        }

        if (!fs.existsSync(filePath)) {
          res.statusCode = 404;
          res.end('Not found');
          return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const imageExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];

        // Thumbnail generation for images
        if (wantThumb && imageExts.includes(ext)) {
          const cacheKey = filename + '?thumb';

          if (thumbCache.has(cacheKey)) {
            const cached = thumbCache.get(cacheKey);
            res.setHeader('Content-Type', cached.contentType);
            res.setHeader('Cache-Control', 'public, max-age=86400');
            res.end(cached.data);
            return;
          }

          try {
            const thumb = await sharp(filePath)
              .rotate() // Auto-correct EXIF orientation
              .resize(THUMB_WIDTH, undefined, { withoutEnlargement: true })
              .webp({ quality: 75 })
              .toBuffer();

            setCache(cacheKey, { data: thumb, contentType: 'image/webp' });

            res.setHeader('Content-Type', 'image/webp');
            res.setHeader('Cache-Control', 'public, max-age=86400');
            res.end(thumb);
            return;
          } catch (err) {
            console.error(`Thumbnail error for ${filename}:`, err.message);
            // Fall through to serve original
          }
        }

        // Serve original file
        const mimeTypes = {
          '.jpg': 'image/jpeg',
          '.jpeg': 'image/jpeg',
          '.png': 'image/png',
          '.gif': 'image/gif',
          '.webp': 'image/webp',
          '.mp4': 'video/mp4',
          '.MP4': 'video/mp4',
          '.JPG': 'image/jpeg',
          '.wav': 'audio/wav',
          '.WAV': 'audio/wav',
        };

        res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        fs.createReadStream(filePath).pipe(res);
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), materialsServer()],
  server: {
    port: 3000,
  },
});
