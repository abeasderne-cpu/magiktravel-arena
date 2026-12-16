# Magik Travel — full-stack image for Coolify
# Builds the frontend, then runs the Express API (which also serves the
# built site) backed by Postgres via DATABASE_URL.

# ---- Build frontend ----
FROM node:20-alpine AS frontend
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

# ---- Runtime ----
FROM node:20-alpine
WORKDIR /app
COPY server/package.json ./
RUN npm install --omit=dev
COPY server/index.js ./
COPY shared ./shared
COPY --from=frontend /app/dist ./dist
EXPOSE 3000
CMD ["node", "index.js"]
