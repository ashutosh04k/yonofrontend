import express from 'express';
import path from 'path';
import fs from 'fs';
import axios from 'axios';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const API = 'https://api.allyonogamess.org/api/apps';

// Cache API response to avoid fetching on every request
let appsCache = null;
let cacheTime = null;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function getApps() {
  const now = Date.now();
  if (appsCache && cacheTime && (now - cacheTime) < CACHE_TTL) {
    return appsCache;
  }
  const response = await axios.get(API);
  appsCache = response.data;
  cacheTime = now;
  return appsCache;
}

// Helper to inject meta into HTML
function injectMeta(html, { title, description, ogImage = '' }) {

  // ✅ Remove ALL old meta safely (including multiline)
  html = html
    .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:title"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:description"[^>]*>/gi, '');

  // ✅ Inject fresh meta
  return html.replace(
    '</head>',
    `
    <title>${title}</title>

    <meta name="title" content="${title}" />
    <meta name="description" content="${description}" />

    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />

    ${ogImage ? `<meta property="og:image" content="${ogImage}" />` : ''}

    </head>
    `
  );
}

function sendWithMeta(res, meta) {
  const html = fs.readFileSync(path.join(__dirname, 'dist', 'index.html'), 'utf8');
  res.send(injectMeta(html, meta));
}

// Serve static files

// ❌ REMOVE static from here (top)
// app.use(express.static(...));


// ✅ 1. HOMEPAGE
app.get('/', async (req, res) => {
  try {
    return sendWithMeta(res, {
      title: "Yono Games 2026 | Slots & Rummy Games ₹500 Bonus.",
      description: "Play Yono Games 2026 with rummy games and slots games. Get ₹500 bonus, smooth gameplay, fast access and enjoy top online earning gaming experience.",
    });
  } catch (error) {
    return res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
});


// ✅ 2. APP ROUTES
app.get('/:slug', async (req, res) => {
  try {
    const slug = req.params.slug;

    const apps = await getApps();
    const appData = apps.find(a => a.slug === slug);

    if (appData) {
      return sendWithMeta(res, {
        title: appData.metatitle || `${appData.name} Download APK 2026`,
        description: appData.metadescription || `${appData.name} download latest version`,
        ogImage: appData.icon || ''
      });
    }

    return res.sendFile(path.join(__dirname, 'dist', 'index.html'));

  } catch (error) {
    return res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
});


// ✅ 3. STATIC FILES (ALWAYS LAST)
app.use(express.static(path.join(__dirname, 'dist')));


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});