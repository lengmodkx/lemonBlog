'use client';

import { ArrowUpRight, GithubLogo, Star, GitFork } from '@phosphor-icons/react';
import GlareHover from '@/components/reactbits/GlareHover';
import CountUp from '@/components/reactbits/CountUp';
import AtlasCard from '@/components/blog-ui/AtlasCard';
import { useIsDarkTheme } from '@/lib/use-theme';
import type { GitHubRepo } from '@/lib/github';

interface ProjectCardProps {
  project: GitHubRepo;
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  });
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const isDark = useIsDarkTheme();

  return (
    <AtlasCard className="h-full" borderGlow={0.48}>
      <GlareHover
        width="100%"
        height="100%"
        background="transparent"
        borderRadius="15px"
        borderColor="transparent"
        glareColor={isDark ? '#e8d3b7' : '#8a5b30'}
        glareOpacity={isDark ? 0.11 : 0.1}
        transitionDuration={650}
      >
        <a
          href={project.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between h-full w-full p-5 sm:p-6"
        >
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <GithubLogo
                  size={20}
                  weight="fill"
                  className="text-muted-foreground group-hover:text-accent transition-colors shrink-0"
                />
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                  {project.name}
                </h3>
              </div>
              <ArrowUpRight
                size={16}
                weight="bold"
                className="text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5"
              />
            </div>

            <p className="text-sm text-muted-foreground line-clamp-2 mb-5 min-h-[2.5rem] leading-relaxed">
              {project.description || 'No description'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground pt-3 border-t border-border/60">
            {project.language && (
              <span className="inline-flex items-center gap-1.5 text-foreground/85">
                <span className="w-2 h-2 rounded-full bg-accent" />
                {project.language}
              </span>
            )}

            <span className="inline-flex items-center gap-1 tabular-nums">
              <Star size={13} weight="fill" className="text-accent" />
              <CountUp to={project.stargazersCount} from={0} duration={0.75} trigger="view" />
            </span>

            <span className="inline-flex items-center gap-1 tabular-nums">
              <GitFork size={13} weight="fill" />
              <CountUp to={project.forksCount} from={0} duration={0.75} trigger="view" />
            </span>

            <span className="ml-auto text-[11px]">Updated {formatDate(project.updatedAt)}</span>
          </div>
        </a>
      </GlareHover>
    </AtlasCard>
  );
}
