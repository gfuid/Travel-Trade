// Serves the app's index.html with per-blog link-preview tags (Open Graph / Twitter).
// WhatsApp, Facebook, LinkedIn and X do not run JavaScript, so the tags for each
// blog post must already be in the HTML the server sends. Visitors get the same
// single-page app as before; only the <head> tags differ.
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const localBlogs = require('../src/data/all_blogs.json');

const SITE_NAME = 'Travel & Trade';

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const clip = (s = '', n = 200) => {
  const t = String(s).replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t;
};

function findLocal(slug) {
  const s = slug.toLowerCase();
  return (
    localBlogs.find((b) => (b.slug || '').toLowerCase() === s) ||
    localBlogs.find((b) => {
      const bs = (b.slug || '').toLowerCase();
      return bs && (bs.startsWith(s) || s.startsWith(bs));
    })
  );
}

async function findInDatabase(slug) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  try {
    const r = await fetch(
      `${url}/rest/v1/blogs?select=name,desc,img,slug,date&slug=eq.${encodeURIComponent(slug)}&limit=1`,
      { headers: { apikey: key }, signal: AbortSignal.timeout(2500) }
    );
    if (!r.ok) return null;
    const rows = await r.json();
    return rows[0] || null;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const origin = `${proto}://${host}`;
  const slug = String(req.query.slug || '').replace(/[^a-zA-Z0-9-_]/g, '');

  let html;
  try {
    const r = await fetch(`${origin}/index.html`);
    html = await r.text();
  } catch {
    res.status(502).send('Could not load page');
    return;
  }

  const blog = slug ? (await findInDatabase(slug)) || findLocal(slug) : null;

  if (blog) {
    const title = `${clip(blog.name, 110)} | ${SITE_NAME}`;
    const desc = clip(blog.desc, 200);
    let img = blog.img || '/og-image.jpg';
    if (img.startsWith('/')) img = origin + img;
    const pageUrl = `${origin}/blog/${blog.slug || slug}`;

    const tags = [
      `<meta property="og:type" content="article" />`,
      `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
      `<meta property="og:url" content="${esc(pageUrl)}" />`,
      `<meta property="og:title" content="${esc(clip(blog.name, 110))}" />`,
      `<meta property="og:description" content="${esc(desc)}" />`,
      `<meta property="og:image" content="${esc(img)}" />`,
      `<meta property="og:image:alt" content="${esc(clip(blog.name, 110))}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(clip(blog.name, 110))}" />`,
      `<meta name="twitter:description" content="${esc(desc)}" />`,
      `<meta name="twitter:image" content="${esc(img)}" />`,
      `<link rel="canonical" href="${esc(pageUrl)}" />`,
    ].join('\n    ');

    html = html
      // drop the site-wide preview tags
      .replace(/\s*<meta (?:property="og:[^"]*"|name="twitter:[^"]*")[^>]*>/g, '')
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(desc)}" />`)
      .replace('</head>', `    ${tags}\n  </head>`);
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
  res.status(200).send(html);
}
