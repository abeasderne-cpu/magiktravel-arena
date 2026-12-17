# Deploying Magik Travel on a VPS

The frontend build is a single file (`dist/index.html`). The recommended Coolify deployment also runs the Node API and Postgres for the blog admin. Static hosting works for the public site, but not for editing posts or server features.

The deployed site supports clean URLs such as `/search?type=hotels` and `/blog`; standalone downloaded HTML files retain hash navigation. Static web servers need an `index.html` fallback for clean routes.

---

## Option A: Coolify + Postgres (recommended)

The `Dockerfile` builds the frontend and runs the Express API (which also serves the built site), backed by Postgres. Blog posts live in the database and are managed from `#/admin`.

**1. Create the database in Coolify**
- **New Resource → Database → PostgreSQL** (any recent version)
- Note the connection details Coolify shows (host, port, user, password, database)

**2. Create the application**
- **New Resource → Application → Git Repository**, select this repo/branch
- **Build Pack → Dockerfile** (auto-detected from the repo root)
- **Port → 3000** (the API/server port)

**3. Set environment variables** (Application → Environment Variables)
- `DATABASE_URL` — e.g. `postgres://user:password@host:5432/dbname` (Coolify can inject this automatically when you connect the database resource)
- `ADMIN_PASSWORD` — your admin dashboard password (change from the default!)

**4. Add your domain** in the *Domains* tab — Coolify provisions the Let's Encrypt certificate automatically, then **Deploy**.

**5. Use the admin dashboard**
- Visit `https://yourdomain.com/admin` and sign in with `ADMIN_PASSWORD`
- The `posts` table is created automatically and seeded with the 5 starter guides on first run

Notes:
- Coolify redeploys automatically on every push to the connected branch.
- The `.dockerignore` keeps `node_modules`/`dist` out of the build context, so builds stay fast.
- Local development: `docker compose up --build` starts Postgres + the app on http://localhost:3000 (see `docker-compose.yml`).
- If the API is unreachable, the frontend falls back to the bundled starter posts, so the site never breaks.

---

## 1. Build the site (on your own machine)

```bash
npm install
npm run build        # produces dist/index.html (~3.5 MB, everything inlined)
```

## 2. Upload it to the VPS

```bash
scp dist/index.html user@YOUR_VPS_IP:/tmp/
```

## 3. Serve it with Nginx (Ubuntu/Debian)

```bash
# install nginx
sudo apt update && sudo apt install -y nginx

# put the file in place
sudo mkdir -p /var/www/magiktravel
sudo cp /tmp/index.html /var/www/magiktravel/index.html

# install the server block (see deploy/nginx.conf)
sudo cp deploy/nginx.conf /etc/nginx/sites-available/magiktravel
sudo ln -s /etc/nginx/sites-available/magiktravel /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Then point your domain's **A record** at the VPS IP and enable HTTPS:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
```

Open the firewall:

```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

## Alternative: Caddy (automatic HTTPS, one file)

```bash
sudo apt install -y caddy
sudo mkdir -p /var/www/magiktravel
sudo cp /tmp/index.html /var/www/magiktravel/index.html
echo 'example.com {
    root * /var/www/magiktravel
    file_server
}' | sudo tee /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Caddy obtains and renews a Let's Encrypt certificate automatically.

## Alternative: Docker

```bash
docker run -d --name magik-travel --restart unless-stopped \
  -p 80:80 -p 443:443 \
  -v "$PWD/dist:/usr/share/nginx/html:ro" nginx:alpine
```

(For HTTPS with Docker, put Caddy or a reverse proxy in front, or use the Nginx + Certbot steps above.)

## Alternative: build directly on the VPS

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git
git clone YOUR_REPO_URL && cd YOUR_REPO
npm install && npm run build
# then serve dist/index.html with Nginx as above
```

## Flights, Stays and Experiences

The Aviasales flight widget handles flights only. The Hotels and Activities tabs show nine curated Klook-listed stays and thirteen experiences even when partner widgets are unavailable. Those listing links currently open Klook or Aviasales directly and **do not contain Magik Travel affiliate tracking**.

If your Magik Travel project has separate Travelpayouts tools, paste each account-generated script URL into `src/config.ts` (`flightWidgetScript`, `hotelWidgetScript` or `klookWidgetScript`). Only scripts from Travelpayouts with a marker and Project ID are accepted. Widgets appear above the curated suggestions rather than replacing them. To monetize individual listing CTAs, replace their direct Klook/Aviasales URLs with links generated for your **Magik Travel project** in Travelpayouts; a plain brand URL is not an affiliate link. The guide does not fake reservations or payments on this site.

## Updating the site

Rebuild locally and copy the new file over — no restart needed (Nginx serves the file from disk):

```bash
npm run build
scp dist/index.html user@YOUR_VPS_IP:/tmp/
ssh user@YOUR_VPS_IP "sudo cp /tmp/index.html /var/www/magiktravel/index.html"
```

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Blank page | Check `sudo nginx -t` passes and the file exists at the configured `root`. Open browser devtools console. |
| 404 on refresh | Clean URLs need the server to fall back to `/index.html`. The included Nginx config does this; Coolify's Dockerfile server already handles it. |
| Old content after update | Hard-refresh (Ctrl/Cmd+Shift+R). The server block sends `Cache-Control: no-cache` for `index.html`. |
| HTTPS errors | Run `sudo certbot --nginx -d example.com` again and check ports 80/443 are open (`sudo ufw status`). |
