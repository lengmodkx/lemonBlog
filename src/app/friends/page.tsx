import { ArrowUpRight, Envelope } from '@phosphor-icons/react/dist/ssr';
import BlogPageHeader from '@/components/blog-ui/BlogPageHeader';
import AtlasCard from '@/components/blog-ui/AtlasCard';
import AtlasStarButton from '@/components/blog-ui/AtlasStarButton';

export const metadata = {
  title: 'Friends',
  description: 'Blogs from friends',
};

const friendLinks = [
  { name: 'cxhello', href: 'https://cxhello.top/about', description: "Java backend developer's tech blog" },
];

export default function FriendsPage() {
  return (
    <div className="min-h-screen bg-background">
      <BlogPageHeader
        indexLabel="05 · ORBIT / FRIENDS"
        title="Friends"
        accentWord="Directory"
        description="A few blogs from friends and fellow engineers. Feel free to explore and connect."
        metric={{ value: friendLinks.length, label: 'Neighbors' }}
        maxWidth="2xl"
      />

      <div className="max-w-2xl mx-auto px-6 py-10 md:py-12">
        <div className="grid gap-4">
          {friendLinks.map((link) => (
            <AtlasCard key={link.name} borderGlow={0.48}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-5 sm:p-6"
              >
                <div className="min-w-0">
                  <h2 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                    {link.name}
                  </h2>
                  {link.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {link.description}
                    </p>
                  )}
                  <p className="font-mono text-xs text-muted-foreground/80 mt-2 truncate">
                    {link.href}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  weight="bold"
                  className="text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-4"
                />
              </a>
            </AtlasCard>
          ))}
        </div>

        <AtlasCard className="mt-10 !p-6" spotlightIntensity={0.45} borderGlow={0.3}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              <p className="text-foreground font-medium mb-1">想交换友链？</p>
              <p>欢迎发邮件附上你的站点名称、简介与地址。</p>
            </div>
            <div className="shrink-0">
              <AtlasStarButton href="mailto:lengmodkx@gmail.com">
                <Envelope size={15} weight="regular" />
                <span>发邮件联系</span>
              </AtlasStarButton>
            </div>
          </div>
        </AtlasCard>
      </div>
    </div>
  );
}
