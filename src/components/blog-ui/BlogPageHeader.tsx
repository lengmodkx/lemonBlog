'use client';

import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react';
import DotGrid from '@/components/reactbits/DotGrid';
import DecryptedText from '@/components/reactbits/DecryptedText';
import ShinyText from '@/components/reactbits/ShinyText';
import CountUp from '@/components/reactbits/CountUp';
import Magnet from '@/components/reactbits/Magnet';
import { useIsDarkTheme } from '@/lib/use-theme';
import { useMotionOK } from './useMotionOK';

export interface BlogPageHeaderProps {
  /** Monospace coordinate eyebrow, e.g. "01 · NOTES / ARCHIVE" */
  indexLabel: string;
  /** Main display title */
  title: string;
  /** Optional accent word highlighted with ShinyText */
  accentWord?: string;
  /** Concise page description */
  description: string;
  /** Optional right-side metric badge */
  metric?: {
    value: number;
    label: string;
    suffix?: string;
  };
  /** Back link visibility (defaults to true) */
  showBack?: boolean;
  /** Narrow container for reading-focused pages (default '5xl') */
  maxWidth?: '2xl' | '5xl';
}

export default function BlogPageHeader({
  indexLabel,
  title,
  accentWord,
  description,
  metric,
  showBack = true,
  maxWidth = '5xl',
}: BlogPageHeaderProps) {
  const isDark = useIsDarkTheme();
  const motionOK = useMotionOK();
  const widthClass = maxWidth === '2xl' ? 'max-w-2xl' : 'max-w-5xl';

  return (
    <div className="relative isolate overflow-hidden border-b border-border/70">
      {/* Precision star-chart DotGrid confined to header, smoothly masked into page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 70% 90% at 82% 10%, rgba(216, 191, 157, 0.08), transparent 68%)'
            : 'radial-gradient(ellipse 70% 90% at 82% 10%, rgba(138, 91, 48, 0.07), transparent 68%)',
          maskImage:
            'linear-gradient(to bottom, #000 0%, #000 58%, rgba(0,0,0,0.28) 84%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, #000 0%, #000 58%, rgba(0,0,0,0.28) 84%, transparent 100%)',
        }}
      >
        {motionOK && (
          <DotGrid
            dotSize={2.1}
            gap={24}
            baseColor={isDark ? '#3a342c' : '#cfc5b4'}
            activeColor={isDark ? '#d8bf9d' : '#8a5b30'}
            proximity={110}
            strength={0.45}
            swell={0.5}
            stretch={0.2}
            glow={0.35}
            fade={0.35}
            opacity={isDark ? 0.6 : 0.55}
            intro={false}
            mouseInteraction={true}
            clickShock={false}
            dpr={1}
          />
        )}
      </div>

      {/* Soft protective surface scrim under text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 72% 76% at 24% 58%, rgba(5, 5, 6, 0.78) 12%, rgba(5, 5, 6, 0.35) 55%, transparent 90%)'
            : 'radial-gradient(ellipse 72% 76% at 24% 58%, rgba(244, 241, 234, 0.85) 12%, rgba(244, 241, 234, 0.42) 55%, transparent 90%)',
        }}
      />

      <div className={`relative z-10 ${widthClass} mx-auto px-6 pt-12 pb-10 md:pt-16 md:pb-12`}>
        {showBack && (
          <div className="mb-7">
            <Magnet padding={24} magnetStrength={4} disabled={!motionOK}>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground hover:text-accent transition-colors"
              >
                <ArrowLeft size={13} weight="bold" />
                <span>Back to Atlas</span>
              </Link>
            </Magnet>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-3">
              <span className="w-5 h-px bg-accent shrink-0" aria-hidden="true" />
              <DecryptedText
                text={indexLabel}
                animateOn="view"
                sequential={true}
                speed={28}
              />
            </div>

            <h1 className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight leading-[1.18]">
              {title}
              {accentWord && (
                <>
                  {' '}
                  <ShinyText
                    text={accentWord}
                    color={isDark ? '#d8bf9d' : '#8a5b30'}
                    shineColor={isDark ? '#fff5e4' : '#d29c60'}
                    speed={4.5}
                    className="font-display italic font-normal"
                  />
                </>
              )}
            </h1>

            <p className="mt-3 text-sm md:text-[15px] text-muted-foreground max-w-xl leading-relaxed">
              {description}
            </p>
          </div>

          {metric && (
            <div className="shrink-0 sm:text-right border-l sm:border-l-0 sm:border-r border-accent/40 pl-3.5 sm:pl-0 sm:pr-4 py-0.5">
              <div className="font-mono text-2xl md:text-3xl font-semibold text-foreground tabular-nums leading-none">
                <CountUp to={metric.value} from={0} duration={0.95} trigger="load" />
                {metric.suffix && (
                  <span className="text-base text-accent ml-0.5">{metric.suffix}</span>
                )}
              </div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted-foreground mt-1.5">
                {metric.label}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
