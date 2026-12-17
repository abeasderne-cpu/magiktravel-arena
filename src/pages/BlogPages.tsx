import { Link } from "../router";
import { tours, type BlogBlock } from "../data";
import { useBlogPosts } from "../blogStore";
import { Container, Flag } from "../ui";
import { BlogCard } from "../components/BlogCard";
import { TourCard } from "../components/TourCard";
import { NotFound } from "./MiscPages";
import { IconArrowLeft, IconCheck } from "../icons";

export function BlogIndexPage() {
  const posts = useBlogPosts();
  return (
    <Container className="py-12 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Travel Guides</p>
      <h1 className="mt-2 font-serif text-4xl font-bold">Travel Guides & Latest Tips</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">Itineraries, timing advice and honest comparisons from writers who have actually taken the trip.</p>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </div>
    </Container>
  );
}

function Block({ b }: { b: BlogBlock }) {
  return (
    <div>
      {b.heading && <h2 className="mt-8 text-2xl font-bold first:mt-0">{b.heading}</h2>}
      {b.paragraphs && b.paragraphs.map((p, i) => <p key={i} className="mt-4 text-[17px] leading-[1.7] text-ink/85">{p}</p>)}
      {b.list && (
        <ul className="mt-4 space-y-2.5">
          {b.list.map((item) => (
            <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-ink/85">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                <IconCheck size={12} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function BlogPostPage({ slug }: { slug: string }) {
  const posts = useBlogPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  const countryTours = tours.filter((t) => t.country === post.country).slice(0, 3);
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <div className="relative h-64 bg-ink sm:h-96">
        <img src={post.image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
      </div>
      <Container className="py-10 sm:py-14">
        <article className="mx-auto max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
            <IconArrowLeft size={14} /> All travel guides
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted">
            <Flag country={post.country} size={14} />
            {post.country}
            <span>·</span>
            {post.date}
            <span>·</span>
            {post.readTime}
          </div>
          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-[40px]">{post.title}</h1>
          <p className="mt-3 text-sm text-muted">By {post.author}</p>
          <div className="mt-8">
            {post.blocks.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-surface p-6 text-sm leading-relaxed text-muted">
            This guide may link to external provider listings. Dates, prices and booking terms are confirmed by the provider; direct listing links are not currently affiliate-tracked.
          </div>
        </article>

        {countryTours.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold sm:text-3xl">Tours & experiences in {post.country}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {countryTours.map((t) => (
                <TourCard key={t.id} tour={t} />
              ))}
            </div>
          </section>
        )}

        <section className="mt-16">
          <h2 className="text-2xl font-bold sm:text-3xl">Keep reading</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
