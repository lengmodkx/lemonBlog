import { getGitHubProjects } from '@/lib/github';
import ProjectCard from '@/components/projects/ProjectCard';
import BlogPageHeader from '@/components/blog-ui/BlogPageHeader';
import AtlasCard from '@/components/blog-ui/AtlasCard';

export const metadata = {
  title: 'Projects',
  description: 'Open source projects and code experiments',
};

export const revalidate = 3600;

export default async function ProjectsPage() {
  const projects = await getGitHubProjects();

  return (
    <div className="min-h-screen bg-background">
      <BlogPageHeader
        indexLabel="02 · OPEN SOURCE / LAB"
        title="Open"
        accentWord="Projects"
        description="A selection of open-source repositories and experiments around backend tooling, OMR engines, and creative engineering."
        metric={{ value: projects.length, label: 'Repositories' }}
      />

      <div className="max-w-5xl mx-auto px-6 py-10 md:py-12">
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <AtlasCard className="!p-16 text-center" spotlightIntensity={0.35}>
            <p className="text-muted-foreground">Unable to load projects right now</p>
          </AtlasCard>
        )}
      </div>
    </div>
  );
}
