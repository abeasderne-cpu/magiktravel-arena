import { Link } from "../router";
import type { BlogPost } from "../data";
import { cn } from "../utils/cn";
import { Flag } from "../ui";
import { IconArrowRight } from "../icons";

export function BlogCard({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <Link to={`/blog/${post.slug}`} className={cn("group flex h-full flex-col", className)}>
      <div className="aspect-[3/2] overflow-hidden rounded-xl bg-surface">
        <img src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand">{post.title}</h3>
      <div className="mt-2 flex items-center gap-2 text-sm text-muted">
        <Flag country={post.country} />
        {post.country}
        <span>·</span>
        {post.readTime}
      </div>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
      <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-brand">
        Read more <IconArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
