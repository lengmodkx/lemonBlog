import Link from 'next/link';
import { ArrowUpRight, Sparkle } from '@phosphor-icons/react/dist/ssr';
import type { Post } from '@/types/post';

interface ArticleCardProps {
  post: Post;
}

export default function ArticleCard({ post }: ArticleCardProps) {
  const formattedDate = new Date(post.date).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).replace(/\//g, '.');

  return (
    <article className="group py-6 border-b border-border/80 last:border-b-0">
      <Link href={`/blog/${post.slug}`} className="block transition-transform duration-300 group-hover:translate-x-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-2">
              <time
                dateTime={post.date}
                className="font-mono text-xs font-medium text-muted-foreground shrink-0 tabular-nums"
              >
                {formattedDate}
              </time>

              <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors tracking-tight">
                {post.title}
              </h3>

              {post.layout === 'review' && (
                <span className="inline-flex items-center gap-1 self-start text-xs font-medium text-accent bg-accent/10 border border-accent/25 px-2.5 py-0.5 rounded-full">
                  <Sparkle size={11} weight="fill" />
                  Review
                </span>
              )}

              {post.layout === 'annual' && (
                <span className="inline-flex items-center gap-1 self-start text-xs font-medium text-accent bg-accent/10 border border-accent/25 px-2.5 py-0.5 rounded-full">
                  <Sparkle size={11} weight="fill" />
                  2026 年度
                </span>
              )}
            </div>

            <p className="text-muted-foreground text-sm line-clamp-2 sm:pl-[5.75rem] leading-relaxed">
              {post.description}
            </p>

            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3 sm:pl-[5.75rem]">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-muted text-muted-foreground border border-border/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <ArrowUpRight
            size={16}
            weight="bold"
            className="text-muted-foreground/60 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1.5"
          />
        </div>
      </Link>
    </article>
  );
}
