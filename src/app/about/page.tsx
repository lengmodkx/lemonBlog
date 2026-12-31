import BlogPageHeader from '@/components/blog-ui/BlogPageHeader';
import AboutInteractive from '@/components/blog-ui/AboutInteractive';

export const metadata = {
  title: 'About',
  description: 'About lemon and this blog',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <BlogPageHeader
        indexLabel="06 · PROFILE / ABOUT"
        title="About"
        accentWord="Lemon"
        description="Java backend engineer, amateur photographer, and traveler based in Hohhot."
        metric={{ value: 7, suffix: '+', label: 'Years Coding' }}
        maxWidth="2xl"
      />

      <div className="max-w-2xl mx-auto px-6 py-10 md:py-12">
        <AboutInteractive />
      </div>
    </div>
  );
}
