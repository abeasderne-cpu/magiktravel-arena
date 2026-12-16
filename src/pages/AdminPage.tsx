import { useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "../router";
import { countries, slugify, type BlogPost, type Country } from "../data";
import { deletePost, exportPosts, importPosts, login, savePost, useBlogPosts } from "../blogStore";
import { useToast } from "../toast";
import { Button, Container, Flag } from "../ui";
import { cn } from "../utils/cn";
import { IconArrowLeft, IconArrowRight, IconCheck, IconChevronLeft, IconChevronRight, IconLock, IconPencil, IconPlus, IconTrash, IconUpload, IconX } from "../icons";

const PW_KEY = "magik-admin-pw";
const inputCls = "h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
const labelCls = "mb-1 block text-xs font-semibold text-muted";

/* ------------------------------- Login gate ------------------------------- */

function LoginGate({ onLogin }: { onLogin: () => void }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const ok = await login(pw);
    setBusy(false);
    if (ok) {
      sessionStorage.setItem(PW_KEY, pw);
      onLogin();
    } else {
      setError("Incorrect password, or the server is unreachable.");
    }
  };

  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-16">
      <form onSubmit={(e) => void submit(e)} className="w-full max-w-sm rounded-2xl border border-line bg-white p-8 shadow-card">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
          <IconLock size={24} />
        </span>
        <h1 className="mt-4 text-center text-2xl font-bold">Admin Dashboard</h1>
        <p className="mt-1 text-center text-sm text-muted">Enter the admin password to manage blog posts.</p>
        <label className="mt-6 block">
          <span className={labelCls}>Password</span>
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" className={inputCls} autoFocus />
        </label>
        {error && <p className="mt-2 text-sm text-danger">{error}</p>}
        <Button type="submit" className="mt-5 w-full" size="lg" disabled={busy}>
          {busy ? "Checking…" : "Sign in"}
        </Button>
        <p className="mt-4 text-center text-xs text-muted">The password is set via the ADMIN_PASSWORD environment variable on the server.</p>
      </form>
    </Container>
  );
}

/* ------------------------------ Image upload ------------------------------ */

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1200;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("no canvas"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("bad image"));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error("read failed"));
    reader.readAsDataURL(file);
  });
}

/* --------------------------------- Editor --------------------------------- */

interface DraftBlock {
  heading: string;
  paragraphs: string; // one per line
  list: string; // one per line
}
interface Draft {
  title: string;
  slug: string;
  slugTouched: boolean;
  country: Country;
  image: string;
  excerpt: string;
  author: string;
  blocks: DraftBlock[];
}

const emptyBlock = (): DraftBlock => ({ heading: "", paragraphs: "", list: "" });

function draftFromPost(post: BlogPost): Draft {
  return {
    title: post.title,
    slug: post.slug,
    slugTouched: true,
    country: post.country,
    image: post.image,
    excerpt: post.excerpt,
    author: post.author,
    blocks: post.blocks.map((b) => ({
      heading: b.heading ?? "",
      paragraphs: (b.paragraphs ?? []).join("\n"),
      list: (b.list ?? []).join("\n"),
    })),
  };
}

const newDraft = (): Draft => ({
  title: "",
  slug: "",
  slugTouched: false,
  country: "Italy",
  image: "",
  excerpt: "",
  author: "",
  blocks: [emptyBlock()],
});

function estimateReadTime(blocks: DraftBlock[]): string {
  const words = blocks
    .map((b) => `${b.heading} ${b.paragraphs} ${b.list}`)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

function PostEditor({ post, password, onDone }: { post: BlogPost | null; password: string; onDone: () => void }) {
  const [draft, setDraft] = useState<Draft>(() => (post ? draftFromPost(post) : newDraft()));
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const push = useToast();
  const allPosts = useBlogPosts();

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((d) => ({ ...d, [key]: value }));

  const updateBlock = (i: number, patch: Partial<DraftBlock>) =>
    setDraft((d) => ({ ...d, blocks: d.blocks.map((b, idx) => (idx === i ? { ...b, ...patch } : b)) }));

  const moveBlock = (i: number, dir: -1 | 1) =>
    setDraft((d) => {
      const j = i + dir;
      if (j < 0 || j >= d.blocks.length) return d;
      const blocks = [...d.blocks];
      [blocks[i], blocks[j]] = [blocks[j], blocks[i]];
      return { ...d, blocks };
    });

  const removeBlock = (i: number) => setDraft((d) => ({ ...d, blocks: d.blocks.filter((_, idx) => idx !== i) }));

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await fileToDataUrl(file);
      set("image", url);
    } catch {
      setError("Could not read that image. Try a JPG or PNG file.");
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    const title = draft.title.trim();
    const slug = draft.slug.trim() || slugify(title);
    if (!title) return setError("Please add a title.");
    if (!slug) return setError("Please add a URL slug.");
    if (allPosts.some((p) => p.slug === slug && p.slug !== post?.slug)) return setError("That slug is already used by another post.");
    if (!draft.excerpt.trim()) return setError("Please add a short excerpt.");
    if (!draft.author.trim()) return setError("Please add an author name.");

    const blocks = draft.blocks
      .map((b) => ({
        heading: b.heading.trim() || undefined,
        paragraphs: b.paragraphs.split("\n").map((s) => s.trim()).filter(Boolean),
        list: b.list.split("\n").map((s) => s.trim()).filter(Boolean),
      }))
      .filter((b) => b.heading || b.paragraphs.length > 0 || b.list.length > 0);
    if (blocks.length === 0) return setError("Add at least one content block with text.");

    const newPost: BlogPost = {
      slug,
      title,
      country: draft.country,
      image: draft.image.trim(),
      excerpt: draft.excerpt.trim(),
      date: post?.date ?? new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      readTime: estimateReadTime(draft.blocks),
      author: draft.author.trim(),
      blocks,
    };

    setSaving(true);
    const ok = await savePost(newPost, password);
    setSaving(false);
    if (!ok) {
      return setError("Could not save — check the server is running and the password is correct.");
    }
    push(post ? "Post updated." : "Post published.");
    onDone();
  };

  return (
    <div className="rounded-2xl border border-line bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{post ? "Edit Post" : "New Post"}</h2>
        <Button variant="ghost" size="sm" onClick={onDone}>
          <IconArrowLeft size={16} /> Back to posts
        </Button>
      </div>

      <div className="mt-6 grid gap-4">
        <label className="block">
          <span className={labelCls}>Title *</span>
          <input
            value={draft.title}
            onChange={(e) => {
              const title = e.target.value;
              setDraft((d) => ({ ...d, title, slug: d.slugTouched ? d.slug : slugify(title) }));
            }}
            placeholder="e.g. 10-Day Italy Itinerary"
            className={inputCls}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={labelCls}>URL slug *</span>
            <input value={draft.slug} onChange={(e) => setDraft((d) => ({ ...d, slug: slugify(e.target.value), slugTouched: true }))} placeholder="10-day-italy-itinerary" className={inputCls} />
          </label>
          <label className="block">
            <span className={labelCls}>Country *</span>
            <select value={draft.country} onChange={(e) => set("country", e.target.value as Country)} className={inputCls}>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <span className={labelCls}>Cover image</span>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input value={draft.image} onChange={(e) => set("image", e.target.value)} placeholder="Paste an image URL…" className={cn(inputCls, "flex-1")} />
            <label className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-brand px-4 text-sm font-semibold text-brand hover:bg-brand-soft">
              <IconUpload size={16} /> {uploading ? "Uploading…" : "Upload file"}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => void onFile(e.target.files?.[0])} />
            </label>
          </div>
          {draft.image && (
            <div className="relative mt-3 w-fit">
              <img src={draft.image} alt="Cover preview" className="h-32 w-48 rounded-lg border border-line object-cover" />
              <button onClick={() => set("image", "")} className="absolute -right-2 -top-2 rounded-full bg-ink p-1 text-white" aria-label="Remove image">
                <IconX size={12} />
              </button>
            </div>
          )}
          <p className="mt-1 text-xs text-muted">Uploaded images are resized before saving. You can also paste any image URL.</p>
        </div>

        <label className="block">
          <span className={labelCls}>Excerpt *</span>
          <textarea value={draft.excerpt} onChange={(e) => set("excerpt", e.target.value)} rows={2} placeholder="One or two sentences shown on cards…" className="w-full rounded-lg border border-line px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </label>

        <label className="block">
          <span className={labelCls}>Author *</span>
          <input value={draft.author} onChange={(e) => set("author", e.target.value)} placeholder="Your name" className={inputCls} />
        </label>

        <div>
          <div className="flex items-center justify-between">
            <span className={labelCls}>Content blocks *</span>
            <Button variant="outline" size="sm" onClick={() => setDraft((d) => ({ ...d, blocks: [...d.blocks, emptyBlock()] }))}>
              <IconPlus size={14} /> Add block
            </Button>
          </div>
          <div className="mt-2 space-y-3">
            {draft.blocks.map((b, i) => (
              <div key={i} className="rounded-xl border border-line bg-surface/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">Block {i + 1}</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => moveBlock(i, -1)} disabled={i === 0} className="rounded-md p-1.5 text-muted hover:bg-white disabled:opacity-30" aria-label="Move up">
                      <IconChevronLeft size={16} />
                    </button>
                    <button onClick={() => moveBlock(i, 1)} disabled={i === draft.blocks.length - 1} className="rounded-md p-1.5 text-muted hover:bg-white disabled:opacity-30" aria-label="Move down">
                      <IconChevronRight size={16} />
                    </button>
                    <button onClick={() => removeBlock(i)} disabled={draft.blocks.length === 1} className="rounded-md p-1.5 text-muted hover:bg-white hover:text-danger disabled:opacity-30" aria-label="Delete block">
                      <IconTrash size={16} />
                    </button>
                  </div>
                </div>
                <input value={b.heading} onChange={(e) => updateBlock(i, { heading: e.target.value })} placeholder="Heading (optional)" className={cn(inputCls, "mt-3")} />
                <textarea value={b.paragraphs} onChange={(e) => updateBlock(i, { paragraphs: e.target.value })} rows={3} placeholder="Paragraphs — one per line" className="mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-brand" />
                <textarea value={b.list} onChange={(e) => updateBlock(i, { list: e.target.value })} rows={2} placeholder="List items — one per line (optional)" className="mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-brand" />
              </div>
            ))}
          </div>
          <p className="mt-1 text-xs text-muted">Reading time is calculated automatically from the content.</p>
        </div>

        {error && <p className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}

        <div className="flex flex-wrap gap-2">
          <Button size="lg" onClick={() => void save()} disabled={saving}>
            <IconCheck size={16} /> {saving ? "Saving…" : post ? "Save changes" : "Publish post"}
          </Button>
          <Button variant="outline" size="lg" onClick={onDone}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Dashboard -------------------------------- */

function Dashboard({ password, onLogout }: { password: string; onLogout: () => void }) {
  const posts = useBlogPosts();
  const push = useToast();
  const [view, setView] = useState<"posts" | "editor">("posts");
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  const stats = useMemo(() => {
    const byCountry: Record<Country, number> = { Italy: 0, India: 0, Morocco: 0 };
    posts.forEach((p) => (byCountry[p.country] += 1));
    return { total: posts.length, byCountry };
  }, [posts]);

  const startNew = () => {
    setEditing(null);
    setView("editor");
  };
  const startEdit = (p: BlogPost) => {
    setEditing(p);
    setView("editor");
  };
  const remove = async (p: BlogPost) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const ok = await deletePost(p.slug, password);
    push(ok ? "Post deleted." : "Could not delete — check the server and password.", ok ? "success" : "info");
  };

  const doExport = () => {
    const blob = new Blob([exportPosts()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "magik-blog-posts.json";
    a.click();
    URL.revokeObjectURL(url);
    push("Posts exported as JSON.");
  };

  const doImport = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const res = await importPosts(text, password);
    if (res.ok) push(`Imported ${res.count} post(s).`);
    else push("Import failed — the file is not a valid posts export.", "info");
  };

  return (
    <Container className="py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Manage blog posts. Changes are saved to the database and appear on the site immediately.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/" className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line px-4 text-sm font-semibold hover:bg-surface">
            View site <IconArrowRight size={14} />
          </Link>
          <Button variant="outline" onClick={onLogout}>
            Sign out
          </Button>
        </div>
      </div>

      {view === "posts" ? (
        <>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              ["Total posts", String(stats.total)],
              ["Italy", String(stats.byCountry.Italy)],
              ["India", String(stats.byCountry.India)],
              ["Morocco", String(stats.byCountry.Morocco)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-line bg-white p-5">
                <p className="text-3xl font-bold tabular-nums">{value}</p>
                <p className="mt-1 text-sm text-muted">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Button size="lg" onClick={startNew}>
              <IconPlus size={16} /> New post
            </Button>
            <Button variant="outline" onClick={doExport}>
              Export posts
            </Button>
            <Button variant="outline" onClick={() => importRef.current?.click()}>
              <IconUpload size={16} /> Import
            </Button>
            <input ref={importRef} type="file" accept="application/json" className="hidden" onChange={(e) => void doImport(e.target.files?.[0])} />
          </div>

          <ul className="mt-6 space-y-3">
            {posts.map((p) => (
              <li key={p.slug} className="flex flex-col gap-3 rounded-xl border border-line bg-white p-4 sm:flex-row sm:items-center">
                {p.image ? (
                  <img src={p.image} alt="" className="h-16 w-24 shrink-0 rounded-lg object-cover" />
                ) : (
                  <span className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-surface text-xs text-muted">No image</span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{p.title}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                    <Flag country={p.country} size={13} /> {p.country} · {p.date} · {p.readTime}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Link to={`/blog/${p.slug}`} className="inline-flex h-9 items-center rounded-lg border border-brand px-3.5 text-sm font-semibold text-brand hover:bg-brand-soft">
                    View
                  </Link>
                  <Button variant="outline" size="sm" onClick={() => startEdit(p)}>
                    <IconPencil size={14} /> Edit
                  </Button>
                  <button onClick={() => void remove(p)} className="rounded-lg border border-line p-2 text-muted transition-colors hover:border-danger hover:text-danger" aria-label={`Delete ${p.title}`}>
                    <IconTrash size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {posts.length === 0 && <p className="mt-8 text-center text-muted">No posts yet. Click "New post" to write your first one.</p>}
        </>
      ) : (
        <div className="mt-8">
          <PostEditor key={editing?.slug ?? "new"} post={editing} password={password} onDone={() => setView("posts")} />
        </div>
      )}
    </Container>
  );
}

/* --------------------------------- Page ----------------------------------- */

export function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(PW_KEY) !== null);

  if (!authed) return <LoginGate onLogin={() => setAuthed(true)} />;

  return (
    <Dashboard
      password={sessionStorage.getItem(PW_KEY) ?? ""}
      onLogout={() => {
        sessionStorage.removeItem(PW_KEY);
        setAuthed(false);
      }}
    />
  );
}
