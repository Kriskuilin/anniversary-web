import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MATERIALS_DIR = path.normalize('F:/奎林_Kris/俩人网站素材库');

// In-memory thumbnail cache: key = "filename" → { data: Buffer, contentType: string }
const thumbCache = new Map();
const THUMB_WIDTH = 400;
const CACHE_MAX = 300;
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);

function setCache(key, value) {
  if (thumbCache.size >= CACHE_MAX) {
    const first = thumbCache.keys().next().value;
    thumbCache.delete(first);
  }
  thumbCache.set(key, value);
}

function isImage(ext) {
  return IMAGE_EXTS.has(ext.toLowerCase());
}

async function generateThumbnail(filePath) {
  return sharp(filePath)
    .rotate()
    .resize(THUMB_WIDTH, undefined, { withoutEnlargement: true })
    .webp({ quality: 75 })
    .toBuffer();
}

// ========================
// Dev server middleware — serves /materials/ from external directory
// ========================
function materialsServer() {
  return {
    name: 'materials-server',
    configureServer(server) {
      server.middlewares.use('/materials', async (req, res) => {
        const url = new URL(req.url, 'http://localhost');
        let requestPath = decodeURIComponent(url.pathname.slice(1)); // remove leading /
        const wantThumbLegacy = url.searchParams.has('thumb');

        // Normalize to prevent directory traversal
        const safeName = path.normalize(requestPath).replace(/^(\.\.[\/\\])+/, '');

        // Handle .thumb.webp requests (for production parity)
        let actualFile = safeName;
        let wantThumb = wantThumbLegacy;
        if (safeName.endsWith('.thumb.webp')) {
          // Extract original filename: "photo.jpg.thumb.webp" → "photo.jpg"
          actualFile = safeName.replace(/\.thumb\.webp$/i, '');
          wantThumb = true;
        }

        const filePath = path.join(MATERIALS_DIR, actualFile);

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

        // Thumbnail generation
        if (wantThumb && isImage(ext)) {
          const cacheKey = actualFile;

          if (thumbCache.has(cacheKey)) {
            const cached = thumbCache.get(cacheKey);
            res.setHeader('Content-Type', cached.contentType);
            res.setHeader('Cache-Control', 'public, max-age=86400');
            res.end(cached.data);
            return;
          }

          try {
            const thumb = await generateThumbnail(filePath);
            setCache(cacheKey, { data: thumb, contentType: 'image/webp' });

            res.setHeader('Content-Type', 'image/webp');
            res.setHeader('Cache-Control', 'public, max-age=86400');
            res.end(thumb);
            return;
          } catch (err) {
            console.error(`Thumbnail error for ${actualFile}:`, err.message);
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

// ========================
// Build plugin — copies referenced materials + pre-generates thumbnails
// ========================
function buildMaterialsPlugin() {
  return {
    name: 'build-materials',
    apply: 'build',
    async closeBundle() {
      const distMaterials = path.join(__dirname, 'dist', 'materials');

      // Dynamically import timeline data to collect referenced files
      const timelinePath = path.join(__dirname, 'src', 'data', 'timeline.js');
      // Use fs to read and extract filenames (avoids ESM import issues during build)
      const timelineSrc = fs.readFileSync(timelinePath, 'utf-8');

      // Extract all quoted filenames from the file
      const filenameRegex = /['"]([^'"]+\.(?:jpg|jpeg|png|gif|webp|mp4|MP4|JPG|JPEG|PNG|GIF|WEBP|wav|WAV))['"]/g;
      const referencedFiles = new Set();
      let match;
      while ((match = filenameRegex.exec(timelineSrc)) !== null) {
        referencedFiles.add(match[1]);
      }

      // If using Bilibili for hero video, skip the local video file
      const blMatch = timelineSrc.match(/export const bilibiliBvId = ['"]([^'"]*)['"]/);
      const hasBilibili = blMatch && blMatch[1].length > 0;
      if (hasBilibili) {
        const heroMatch = timelineSrc.match(/export const heroVideo = ['"]([^'"]+)['"]/);
        if (heroMatch) {
          const heroFile = heroMatch[1];
          if (referencedFiles.has(heroFile)) {
            referencedFiles.delete(heroFile);
            console.log(`  📌 Skipping hero video (using Bilibili): ${heroFile}\n`);
          }
        }
      }

      console.log(`\n📦 Build: copying ${referencedFiles.size} referenced media files to dist/materials/...\n`);

      // Ensure dist/materials exists
      if (!fs.existsSync(distMaterials)) {
        fs.mkdirSync(distMaterials, { recursive: true });
      }

      const CF_SIZE_LIMIT_MB = 25;
      const COMPRESS_THRESHOLD_MB = 20; // Compress images above this threshold
      const MAX_IMAGE_WIDTH = 2560;      // Resize oversized images to this max width
      let copied = 0;
      let thumbnails = 0;
      let compressed = 0;
      let skipped = 0;
      let warnings = [];

      for (const filename of referencedFiles) {
        const srcPath = path.join(MATERIALS_DIR, filename);

        if (!fs.existsSync(srcPath)) {
          console.warn(`  ⚠  Missing: ${filename}`);
          skipped++;
          continue;
        }

        const stat = fs.statSync(srcPath);
        const srcSizeMB = (stat.size / (1024 * 1024)).toFixed(1);
        const ext = path.extname(filename);

        let destPath = path.join(distMaterials, filename);
        let destSizeMB = srcSizeMB;

        if (isImage(ext) && stat.size > COMPRESS_THRESHOLD_MB * 1024 * 1024) {
          // Compress oversized images for Cloudflare compatibility
          // Keep the original filename so JS references still work
          try {
            const compressedBuf = await sharp(srcPath)
              .rotate()
              .resize(MAX_IMAGE_WIDTH, undefined, { withoutEnlargement: true })
              .jpeg({ quality: 85, mozjpeg: true })
              .toBuffer();

            fs.writeFileSync(destPath, compressedBuf); // Overwrite with same filename
            destSizeMB = (compressedBuf.length / (1024 * 1024)).toFixed(1);
            compressed++;
            process.stdout.write(`  🔧 ${filename} (${srcSizeMB}→${destSizeMB} MB)\n`);
          } catch (err) {
            console.warn(`  ⚠  Compression failed for ${filename}, copying original:`, err.message);
            fs.copyFileSync(srcPath, destPath);
          }
        } else {
          // Copy original file as-is
          fs.copyFileSync(srcPath, destPath);
          if (isImage(ext)) {
            process.stdout.write(`  ✅ ${filename} (${srcSizeMB} MB)\r`);
          } else {
            process.stdout.write(`  📁 ${filename} (${srcSizeMB} MB)\r`);
          }
        }
        copied++;

        // Warn about files still over Cloudflare limit
        const destStat = fs.statSync(destPath);
        if (destStat.size > CF_SIZE_LIMIT_MB * 1024 * 1024) {
          warnings.push(
            `  ⚠  ${path.basename(destPath)} (${destSizeMB}MB) exceeds Cloudflare Pages 25MB file limit!`
          );
        }

        // Generate .thumb.webp for images
        if (isImage(ext)) {
          const baseName = path.basename(destPath); // Use compressed filename if compressed
          const thumbFilename = baseName.replace(/\.[^.]+$/, '') + '.thumb.webp';
          const thumbPath = path.join(distMaterials, thumbFilename);
          try {
            const thumb = await generateThumbnail(srcPath);
            fs.writeFileSync(thumbPath, thumb);
            thumbnails++;
          } catch (err) {
            console.warn(`\n  ⚠  Thumbnail failed for ${filename}:`, err.message);
          }
        }
      }

      console.log(`\n📦 Build materials summary:`);
      console.log(`   Copied: ${copied} files`);
      console.log(`   Thumbnails generated: ${thumbnails}`);
      if (compressed > 0) console.log(`   Compressed (oversized): ${compressed}`);
      if (skipped > 0) console.log(`   Skipped (missing): ${skipped}`);
      if (warnings.length > 0) {
        console.log(`\n⚠  Issues for Cloudflare Pages:`);
        warnings.forEach(w => console.log(w));
      }
      console.log('');
    }
  };
}

export default defineConfig({
  plugins: [react(), materialsServer(), buildMaterialsPlugin()],
  server: {
    port: 3000,
  },
});
