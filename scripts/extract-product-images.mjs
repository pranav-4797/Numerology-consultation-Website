import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

// Minimal .env.local reader (no extra dotenv dependency)
function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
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

async function main() {
  loadEnvLocal();

  const app = initializeApp({
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  });

  const db = getFirestore(app);
  const outDir = path.resolve(process.cwd(), 'public/images/products');
  fs.mkdirSync(outDir, { recursive: true });

  const mapPath = path.resolve(process.cwd(), 'src/data/productImageMap.json');
  const existingMap = fs.existsSync(mapPath)
    ? JSON.parse(fs.readFileSync(mapPath, 'utf8'))
    : {};

  const snapshot = await getDocs(collection(db, 'products'));
  let convertedCount = 0;
  let totalRawBytes = 0;
  let totalWebpBytes = 0;

  for (const docSnap of snapshot.docs) {
    const data = docSnap.data();
    const id = docSnap.id;
    const sources = [];
    if (typeof data.image === 'string' && data.image.startsWith('data:image/')) {
      sources.push(data.image);
    }
    if (Array.isArray(data.images)) {
      for (const img of data.images) {
        if (typeof img === 'string' && img.startsWith('data:image/') && !sources.includes(img)) {
          sources.push(img);
        }
      }
    }

    for (let idx = 0; idx < sources.length; idx++) {
      const dataUri = sources[idx];
      const fp = imageFingerprint(dataUri);
      const commaIdx = dataUri.indexOf(',');
      if (commaIdx === -1) continue;
      const rawBuf = Buffer.from(dataUri.slice(commaIdx + 1), 'base64');
      totalRawBytes += rawBuf.length;

      const fileName = `${id}-${idx}-${fp.split('-')[1]}.webp`;
      const filePath = path.join(outDir, fileName);
      const publicUrl = `/images/products/${fileName}`;

      const webpBuf = await sharp(rawBuf)
        .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();

      fs.writeFileSync(filePath, webpBuf);
      totalWebpBytes += webpBuf.length;
      existingMap[fp] = publicUrl;
      convertedCount++;
      console.log(`✓ ${fileName}: ${(rawBuf.length / 1024).toFixed(1)} KB → ${(webpBuf.length / 1024).toFixed(1)} KB`);
    }
  }

  fs.mkdirSync(path.dirname(mapPath), { recursive: true });
  fs.writeFileSync(mapPath, JSON.stringify(existingMap, null, 2) + '\n', 'utf8');

  console.log(`\nDone! Converted ${convertedCount} image(s) from ${snapshot.size} product(s).`);
  console.log(
    `Total size: ${(totalRawBytes / 1024).toFixed(1)} KB → ${(totalWebpBytes / 1024).toFixed(1)} KB WebP (${(
      (1 - totalWebpBytes / (totalRawBytes || 1)) *
      100
    ).toFixed(1)}% smaller)`
  );
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
