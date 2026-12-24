import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

function imageFingerprint(dataUri) {
  let hash = 2166136261;
  const len = dataUri.length;
  const step = Math.max(1, Math.floor(len / 2048));
  for (let i = 0; i < len; i += step) {
    hash ^= dataUri.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${len}-${(hash >>> 0).toString(36)}`;
}

async function optimizeStaticAssets() {
  // 1. Logo: 554x554 JPEG (53.4 KB) -> 128x128 WebP (~4 KB)
  const logoSrc = path.resolve(process.cwd(), 'public/logo.jpg');
  if (fs.existsSync(logoSrc)) {
    const out = path.resolve(process.cwd(), 'public/logo-128.webp');
    const buf = await sharp(logoSrc)
      .resize({ width: 128, height: 128, fit: 'cover' })
      .webp({ quality: 82 })
      .toBuffer();
    fs.writeFileSync(out, buf);
    console.log(`✓ public/logo-128.webp (${(buf.length / 1024).toFixed(1)} KB)`);
  }

  // 2. Certificate: 1024x758 JPEG (212 KB) -> 640w & 1024w WebP
  const certSrc = path.resolve(process.cwd(), 'public/certificates/advance-numerology-course.jpg');
  if (fs.existsSync(certSrc)) {
    const out640 = path.resolve(process.cwd(), 'public/certificates/advance-numerology-course-640.webp');
    const out1024 = path.resolve(process.cwd(), 'public/certificates/advance-numerology-course.webp');
    const buf640 = await sharp(certSrc)
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toBuffer();
    const buf1024 = await sharp(certSrc)
      .resize({ width: 1024, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
    fs.writeFileSync(out640, buf640);
    fs.writeFileSync(out1024, buf1024);
    console.log(`✓ advance-numerology-course-640.webp (${(buf640.length / 1024).toFixed(1)} KB)`);
    console.log(`✓ advance-numerology-course.webp (${(buf1024.length / 1024).toFixed(1)} KB)`);
  }
}

async function main() {
  loadEnvLocal();
  await optimizeStaticAssets();

  const app = initializeApp({
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  });

  const db = getFirestore(app);
  const mapPath = path.resolve(process.cwd(), 'src/data/productImageMap.json');
  const existingMap = fs.existsSync(mapPath)
    ? JSON.parse(fs.readFileSync(mapPath, 'utf8'))
    : {};

  const targets = [
    { col: 'products', fields: ['image', 'images'], maxW: 900, quality: 80 },
    { col: 'services', fields: ['image'], maxW: 800, quality: 78 },
    { col: 'workshops', fields: ['image'], maxW: 900, quality: 78 },
    { col: 'events', fields: ['poster'], maxW: 900, quality: 78 },
    { col: 'testimonials', fields: ['photo'], maxW: 256, quality: 80 },
    { col: 'blogs', fields: ['coverImage'], maxW: 1000, quality: 80 },
    { col: 'gallery', fields: ['url'], maxW: 1000, quality: 78 },
  ];

  let convertedCount = 0;
  let totalRaw = 0;
  let totalWebp = 0;

  for (const { col, fields, maxW, quality } of targets) {
    const outDir = path.resolve(process.cwd(), `public/images/${col}`);
    let snapshot;
    try {
      snapshot = await getDocs(collection(db, col));
    } catch (e) {
      console.log(`! skipped ${col}: ${e.message}`);
      continue;
    }

    for (const docSnap of snapshot.docs) {
      const data = docSnap.data();
      const id = docSnap.id;
      const sources = [];

      for (const field of fields) {
        const val = data[field];
        if (typeof val === 'string' && val.startsWith('data:image/') && !sources.includes(val)) {
          sources.push(val);
        } else if (Array.isArray(val)) {
          for (const item of val) {
            if (typeof item === 'string' && item.startsWith('data:image/') && !sources.includes(item)) {
              sources.push(item);
            }
          }
        }
      }

      for (let idx = 0; idx < sources.length; idx++) {
        const dataUri = sources[idx];
        const fp = imageFingerprint(dataUri);
        if (existingMap[fp]) continue; // Already extracted!

        const commaIdx = dataUri.indexOf(',');
        if (commaIdx === -1) continue;
        const rawBuf = Buffer.from(dataUri.slice(commaIdx + 1), 'base64');
        totalRaw += rawBuf.length;

        fs.mkdirSync(outDir, { recursive: true });
        const fileName = `${id}-${idx}-${fp.split('-')[1]}.webp`;
        const filePath = path.join(outDir, fileName);
        const publicUrl = `/images/${col}/${fileName}`;

        const webpBuf = await sharp(rawBuf)
          .resize({ width: maxW, height: maxW, fit: 'inside', withoutEnlargement: true })
          .webp({ quality })
          .toBuffer();

        fs.writeFileSync(filePath, webpBuf);
        totalWebp += webpBuf.length;
        existingMap[fp] = publicUrl;
        convertedCount++;
        console.log(`✓ ${col}/${fileName}: ${(rawBuf.length / 1024).toFixed(1)} KB → ${(webpBuf.length / 1024).toFixed(1)} KB`);
      }
    }
  }

  fs.mkdirSync(path.dirname(mapPath), { recursive: true });
  fs.writeFileSync(mapPath, JSON.stringify(existingMap, null, 2) + '\n', 'utf8');

  console.log(`\nDone! Newly extracted ${convertedCount} image(s).`);
  if (convertedCount > 0) {
    console.log(`Batch size: ${(totalRaw / 1024).toFixed(1)} KB → ${(totalWebp / 1024).toFixed(1)} KB WebP`);
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
