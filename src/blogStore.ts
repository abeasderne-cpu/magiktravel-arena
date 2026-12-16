import { useEffect, useState } from "react";
import { blogPosts as seedPosts, resolveImage, type BlogPost } from "./data";
import { API_BASE } from "./config";

/**
 * Blog post data layer.
 *
 * Posts come from the Postgres-backed API (GET /api/posts). If the API
 * is unreachable (e.g. local dev without the backend), the bundled seed
 * posts from src/data.ts are used as a fallback so the site still works.
 */

let cache: BlogPost[] = seedPosts;
let loaded = false;
let inflight: Promise<void> | null = null;
const listeners = new Set<(posts: BlogPost[]) => void>();

function emit() {
  listeners.forEach((l) => l(cache));
}

export function refreshPosts(force = false): Promise<void> {
  if (loaded && !force) return Promise.resolve();
  if (inflight) return inflight;
  inflight = fetch(`${API_BASE}/posts`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((data: unknown) => {
      if (Array.isArray(data)) {
        cache = (data as BlogPost[]).map((p) => ({ ...p, image: resolveImage(p.image) }));
        loaded = true;
      }
    })
    .catch(() => {
      /* API unreachable — keep bundled seeds */
    })
    .finally(() => {
      inflight = null;
      emit();
    });
  return inflight;
}

export function useBlogPosts(): BlogPost[] {
  const [posts, setPosts] = useState<BlogPost[]>(cache);
  useEffect(() => {
    const update = (p: BlogPost[]) => setPosts(p);
    listeners.add(update);
    void refreshPosts();
    return () => {
      listeners.delete(update);
    };
  }, []);
  return posts;
}

export function getCachedPosts(): BlogPost[] {
  return cache;
}

export async function login(password: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function savePost(post: BlogPost, password: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": password },
      body: JSON.stringify(post),
    });
    if (!res.ok) return false;
    await refreshPosts(true);
    return true;
  } catch {
    return false;
  }
}

export async function deletePost(slug: string, password: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/posts/${encodeURIComponent(slug)}`, {
      method: "DELETE",
      headers: { "x-admin-password": password },
    });
    if (!res.ok) return false;
    await refreshPosts(true);
    return true;
  } catch {
    return false;
  }
}

export function exportPosts(): string {
  return JSON.stringify(cache, null, 2);
}

export async function importPosts(json: string, password: string): Promise<{ ok: boolean; count: number }> {
  try {
    const parsed = JSON.parse(json);
    if (!Array.isArray(parsed)) return { ok: false, count: 0 };
    let count = 0;
    for (const p of parsed as BlogPost[]) {
      if (p && typeof p.slug === "string" && typeof p.title === "string" && Array.isArray(p.blocks)) {
        if (await savePost(p, password)) count++;
      }
    }
    return { ok: count > 0, count };
  } catch {
    return { ok: false, count: 0 };
  }
}
