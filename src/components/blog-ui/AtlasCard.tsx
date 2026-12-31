'use client';

import type { ReactNode } from 'react';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { useIsDarkTheme } from '@/lib/use-theme';

interface AtlasCardProps {
  children: ReactNode;
  className?: string;
  spotlightIntensity?: number;
  borderGlow?: number;
}

/**
 * Night Atlas themed SpotlightCard that automatically adapts between
 * Obsidian Dark (#0d0c0e / gold #d8bf9d) and Warm Paper Light (#fbf8f2 / bronze #8a5b30).
 */
export default function AtlasCard({
  children,
  className = '',
  spotlightIntensity,
  borderGlow = 0.42,
}: AtlasCardProps) {
  const isDark = useIsDarkTheme();

  return (
    <SpotlightCard
      theme={isDark ? 'dark' : 'light'}
      spotlightColor={isDark ? 'rgba(216, 191, 157, 0.16)' : 'rgba(138, 91, 48, 0.13)'}
      intensity={spotlightIntensity ?? (isDark ? 0.85 : 0.72)}
      borderGlow={borderGlow}
      className={`!rounded-2xl !p-0 transition-colors ${
        isDark
          ? '!bg-[#0d0c0e] !border-[rgba(238,232,221,0.13)]'
          : '!bg-[#fbf8f2] !border-[rgba(28,26,24,0.14)]'
      } ${className}`}
    >
      {children}
    </SpotlightCard>
  );
}
