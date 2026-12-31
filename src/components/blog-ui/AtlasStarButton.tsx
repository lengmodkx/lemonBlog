'use client';

import type { ReactNode } from 'react';
import StarBorder from '@/components/reactbits/StarBorder';
import { useIsDarkTheme } from '@/lib/use-theme';

interface AtlasStarButtonProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
  forceDark?: boolean;
}

export default function AtlasStarButton({
  href,
  children,
  external = false,
  className = '',
  forceDark = false,
}: AtlasStarButtonProps) {
  const themeDark = useIsDarkTheme();
  const isDark = forceDark || themeDark;

  return (
    <StarBorder
      as="a"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      theme={isDark ? 'dark' : 'light'}
      color={isDark ? '#e8d3b7' : '#8a5b30'}
      trailColor={isDark ? '#a87d4f' : '#c69963'}
      backgroundColor={isDark ? '#0e0d0f' : '#fbf8f2'}
      textColor={isDark ? '#eee8dd' : '#1c1a18'}
      borderColor={isDark ? 'rgba(238, 232, 221, 0.16)' : 'rgba(28, 26, 24, 0.16)'}
      duration={7}
      thickness={1}
      radius={999}
      glow={0.55}
      stars={1}
      hover="brighten"
      className={`!px-5 !py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5 ${className}`}
    >
      {children}
    </StarBorder>
  );
}
