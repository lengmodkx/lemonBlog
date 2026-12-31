import { getAllCategories, getPostsByCategory } from '@/lib/posts';
import ArticleCard from '@/components/ArticleCard';
import CategoryFilter from '@/components/CategoryFilter';
import BlogPageHeader from '@/components/blog-ui/BlogPageHeader';
import AtlasCard from '@/components/blog-ui/AtlasCard';

export const metadata = {
  title: 'Blog',
  description: 'All posts',
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const params = await searchParams;
  const catParam = params.cat;

  const posts = getPostsByCategory(catParam);
  const categories = getAllCategories();

  return (
    <div className="min-h-screen bg-background">
      <BlogPageHeader
        indexLabel="01 · ARCHIVE / NOTES"
        title="All"
        accentWord="Posts"
        description="Notes on learning, distributed systems, troubleshooting, and life along the road."
        metric={{ value: posts.length, label: catParam ? `${catParam} Entries` : 'Total Entries' }}
        showBack={false}
      />

      <div className="max-w-5xl mx-auto px-6 py-10 md:py-12">
        <CategoryFilter
          categories={categories}
          selectedCategory={catParam}
        />

        {posts.length > 0 ? (
          <AtlasCard className="!px-6" spotlightIntensity={0.48} borderGlow={0.35}>
            <div>
              {posts.map((post) => (
                <ArticleCard key={post.slug} post={post} />
              ))}
            </div>
          </AtlasCard>
        ) : (
          <AtlasCard className="!p-16 text-center" spotlightIntensity={0.35}>
            <p className="text-muted-foreground">No posts yet</p>
          </AtlasCard>
        )}
      </div>
    </div>
  );
}
