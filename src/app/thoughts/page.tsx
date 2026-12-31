import Link from 'next/link';
import { ArrowLeft, ArrowRight, Lightbulb, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { getThoughtsPaginated, THOUGHTS_PER_PAGE, Thought } from '@/lib/thoughts';
import { formatDate } from '@/utils/date';
import BlogPageHeader from '@/components/blog-ui/BlogPageHeader';
import AtlasCard from '@/components/blog-ui/AtlasCard';

/** Render thought markdown to HTML. */
async function renderMarkdown(md: string): Promise<string> {
  const out = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(md);
  return out.toString();
}

export const metadata = {
  title: 'Thoughts',
  description: 'Random thoughts, ideas, and reflections',
};

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function ThoughtsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const requestedPage = parseInt(params.page || '1', 10);
  const { thoughts, currentPage, totalPages, totalThoughts } = getThoughtsPaginated(requestedPage);

  const showPagination = totalPages > 1;
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  // Pre-render markdown for each thought so list and detail pages match.
  const items: Array<Thought & { contentHtml: string }> = await Promise.all(
    thoughts.map(async (t) => ({
      ...t,
      contentHtml: await renderMarkdown(t.content),
    })),
  );

  return (
    <div className="min-h-screen bg-background">
      <BlogPageHeader
        indexLabel="04 · FRAGMENTS / THOUGHTS"
        title="Quiet"
        accentWord="Thoughts"
        description="Random thoughts, ideas, and reflections — captured as they come."
        metric={{ value: totalThoughts, label: 'Fragments' }}
        maxWidth="2xl"
      />

      <div className="max-w-2xl mx-auto px-6 py-10 md:py-12">
        {items.length > 0 ? (
          <>
            <ol className="relative border-l border-border ml-2 space-y-6">
              {items.map((thought) => (
                <li key={thought.slug} className="relative pl-6">
                  <span
                    className="absolute -left-[5px] top-6 flex h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-background"
                    aria-hidden="true"
                  />
                  <AtlasCard className="!p-5 sm:!p-6" spotlightIntensity={0.55} borderGlow={0.35}>
                    <div>
                      <div className="flex items-baseline justify-between gap-3 flex-wrap">
                        <time className="font-mono text-xs text-muted-foreground">
                          {formatDate(thought.date)}
                        </time>
                        <Link
                          href={`/thoughts/${thought.slug}`}
                          className="inline-flex items-center gap-0.5 font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
                          aria-label={`Open thought ${thought.date} as a page`}
                        >
                          Open
                          <ArrowUpRight size={12} weight="bold" />
                        </Link>
                      </div>
                      {thought.title && (
                        <h2 className="mt-2.5 text-lg font-medium text-foreground">
                          <Link
                            href={`/thoughts/${thought.slug}`}
                            className="hover:text-accent transition-colors"
                          >
                            {thought.title}
                          </Link>
                        </h2>
                      )}
                      <div
                        className="mt-2.5 text-[15px] text-foreground/90 leading-relaxed [&_p]:my-3.5 first:[&_p]:mt-0 last:[&_p]:mb-0"
                        dangerouslySetInnerHTML={{ __html: thought.contentHtml }}
                      />
                    </div>
                  </AtlasCard>
                </li>
              ))}
            </ol>

            {showPagination && (
              <nav className="mt-10 flex items-center justify-between text-sm">
                {hasPrev ? (
                  <Link
                    href={`/thoughts?page=${currentPage - 1}`}
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ArrowLeft size={14} weight="bold" />
                    Newer
                  </Link>
                ) : (
                  <span />
                )}
                <span className="font-mono text-xs text-muted-foreground">
                  Page {currentPage} of {totalPages} · {totalThoughts} total
                </span>
                {hasNext ? (
                  <Link
                    href={`/thoughts?page=${currentPage + 1}`}
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Older
                    <ArrowRight size={14} weight="bold" />
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            )}
            {!showPagination && totalThoughts > 0 && (
              <p className="mt-10 font-mono text-xs text-muted-foreground text-center">
                {totalThoughts} {totalThoughts === 1 ? 'thought' : 'thoughts'} · {THOUGHTS_PER_PAGE} per page when more are added
              </p>
            )}
          </>
        ) : (
          <AtlasCard className="!p-16 text-center" spotlightIntensity={0.35}>
            <Lightbulb size={32} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-muted-foreground">No thoughts yet</p>
          </AtlasCard>
        )}
      </div>
    </div>
  );
}
