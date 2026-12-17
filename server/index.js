/**
 * Magik Travel API + static site server.
 *
 * - Serves blog posts from Postgres (table auto-created, seeded on first run)
 * - Admin mutations are protected by the ADMIN_PASSWORD env var
 * - Serves the built frontend from ./dist when present (single-origin, no CORS needed)
 *
 * Env: DATABASE_URL (required), ADMIN_PASSWORD (default "magik2026"), PORT (default 3000)
 */
const express = require("express");
const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "magik2026";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const app = express();

// CORS (allows the Vite dev server on another port to call the API)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type, x-admin-password");
  res.header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use(express.json({ limit: "6mb" }));

function rowToPost(row) {
  return {
    slug: row.slug,
    title: row.title,
    country: row.country,
    image: row.image,
    excerpt: row.excerpt,
    date: row.date,
    readTime: row.read_time,
    author: row.author,
    blocks: row.blocks,
  };
}

async function upsertPost(p) {
  await pool.query(
    `INSERT INTO posts (slug, title, country, image, excerpt, date, read_time, author, blocks, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, now())
     ON CONFLICT (slug) DO UPDATE SET
       title = EXCLUDED.title,
       country = EXCLUDED.country,
       image = EXCLUDED.image,
       excerpt = EXCLUDED.excerpt,
       date = EXCLUDED.date,
       read_time = EXCLUDED.read_time,
       author = EXCLUDED.author,
       blocks = EXCLUDED.blocks,
       updated_at = now()`,
    [p.slug, p.title, p.country, p.image || "", p.excerpt || "", p.date || "", p.readTime || "", p.author || "", JSON.stringify(p.blocks || [])],
  );
}

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      country TEXT NOT NULL,
      image TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      date TEXT NOT NULL DEFAULT '',
      read_time TEXT NOT NULL DEFAULT '',
      author TEXT NOT NULL DEFAULT '',
      blocks JSONB NOT NULL DEFAULT '[]',
      created_at TIMESTAMPTZ DEFAULT now(),
      updated_at TIMESTAMPTZ DEFAULT now()
    )`);

  const seedsPath = [
    path.join(__dirname, "shared", "blog-seeds.json"), // Docker layout
    path.join(__dirname, "..", "shared", "blog-seeds.json"), // local dev
  ].find((p) => fs.existsSync(p));
  if (seedsPath) {
    const seeds = JSON.parse(fs.readFileSync(seedsPath, "utf8"));
    for (const p of seeds) {
      await pool.query(
        `INSERT INTO posts (slug, title, country, image, excerpt, date, read_time, author, blocks, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, now())
         ON CONFLICT (slug) DO NOTHING`,
        [p.slug, p.title, p.country, p.image || "", p.excerpt || "", p.date || "", p.readTime || "", p.author || "", JSON.stringify(p.blocks || [])],
      );
    }
    console.log(`Ensured ${seeds.length} starter posts are present`);
  }
}

function requireAdmin(req, res, next) {
  if (req.headers["x-admin-password"] === ADMIN_PASSWORD) return next();
  return res.status(401).json({ error: "Unauthorized" });
}

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.get("/api/posts", async (_req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM posts ORDER BY created_at DESC");
    res.json(rows.map(rowToPost));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/api/posts/:slug", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM posts WHERE slug = $1", [req.params.slug]);
    if (!rows[0]) return res.status(404).json({ error: "Not found" });
    res.json(rowToPost(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/api/admin/login", (req, res) => {
  const ok = Boolean(req.body) && req.body.password === ADMIN_PASSWORD;
  res.status(ok ? 200 : 401).json({ ok });
});

app.post("/api/posts", requireAdmin, async (req, res) => {
  const p = req.body;
  if (!p || typeof p.slug !== "string" || typeof p.title !== "string" || !Array.isArray(p.blocks)) {
    return res.status(400).json({ error: "Invalid post" });
  }
  try {
    await upsertPost(p);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.delete("/api/posts/:slug", requireAdmin, async (req, res) => {
  try {
    await pool.query("DELETE FROM posts WHERE slug = $1", [req.params.slug]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// Serve the built frontend (single origin — no CORS needed in production)
const dist = path.join(__dirname, "dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get("*", (req, res) => {
    if (req.path.startsWith("/api/")) return res.status(404).json({ error: "Not found" });
    res.sendFile(path.join(dist, "index.html"));
  });
}

initDb()
  .then(() => {
    app.listen(PORT, () => console.log(`Magik Travel running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Database init failed:", err.message);
    process.exit(1);
  });
