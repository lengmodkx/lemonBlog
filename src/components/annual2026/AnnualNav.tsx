'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft } from '@phosphor-icons/react';
import { ALL_SLIDE_IDS, NAV_CHAPTERS } from './data';
import { THEME_LIST, type AnnualThemeConfig, type AnnualThemeId } from './themes';

interface AnnualNavProps {
  activeChapter: string;
  activeSlideIdx: number;
  theme: AnnualThemeConfig;
  onSelectTheme: (id: AnnualThemeId) => void;
  onJumpToSlide: (id: string) => void;
  isAnyPlaying: boolean;
  audioLabel: string;
  onToggleGlobalAudio: () => void;
  scrollProgress: number;
}

export default function AnnualNav({
  activeChapter,
  activeSlideIdx,
  theme,
  onSelectTheme,
  onJumpToSlide,
  isAnyPlaying,
  audioLabel,
  onToggleGlobalAudio,
  scrollProgress,
}: AnnualNavProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="annual-scroll-progress fixed top-0 left-0 right-0 h-[2.5px] z-[90] pointer-events-none"
        style={{
          transform: `scaleX(${scrollProgress.toFixed(4)})`,
          background: 'linear-gradient(90deg, var(--a-accent), var(--a-accent-2))',
        }}
      />

      <header
        aria-label="2026 年度总结章节导航"
        className="fixed top-3 left-1/2 -translate-x-1/2 z-[70] w-[min(1160px,calc(100%-20px))] sm:w-[min(1160px,calc(100%-24px))] rounded-full border backdrop-blur-xl px-2.5 sm:px-3.5 py-1.5 sm:py-2 flex items-center justify-between gap-2 shadow-lg transition-colors"
        style={{
          backgroundColor:
            theme.mode === 'dark' ? 'rgba(14, 16, 24, 0.82)' : 'rgba(255, 255, 255, 0.86)',
          borderColor: 'var(--a-border-strong)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-medium border transition-colors shrink-0 hover:opacity-90"
            style={{
              backgroundColor: 'var(--a-surface-subtle)',
              borderColor: 'var(--a-border)',
              color: 'var(--a-ink-2)',
            }}
          >
            <ArrowLeft size={12} weight="bold" />
            <span>博客</span>
          </Link>

          <button
            type="button"
            onClick={() => onJumpToSlide('top')}
            className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-tight whitespace-nowrap min-w-0 cursor-pointer"
            style={{ color: 'var(--a-ink)' }}
          >
            <span
              aria-hidden="true"
              className={`w-6 h-6 rounded-full shrink-0 relative ${
                isAnyPlaying ? 'annual-spin-fast' : ''
              }`}
              style={{
                background:
                  'radial-gradient(circle, var(--a-accent) 0 28%, #161923 30% 62%, #2c3142 64% 66%, #141720 68% 100%)',
              }}
            >
              <span className="absolute inset-[9px] rounded-full bg-white" />
            </span>
            <span className="sm:hidden">2026</span>
            <span className="hidden sm:inline">
              2026 年度唱片
              <span className="hidden xl:inline font-normal opacity-65"> · Lemon</span>
            </span>
            <span
              className="lg:hidden font-annual-mono text-[10px] px-2 py-0.5 rounded-full border shrink-0"
              style={{
                backgroundColor: 'var(--a-surface-subtle)',
                borderColor: 'var(--a-border)',
                color: 'var(--a-accent)',
              }}
            >
              {String(activeSlideIdx + 1).padStart(2, '0')}/{String(ALL_SLIDE_IDS.length).padStart(2, '0')}
            </span>
          </button>
        </div>

        {/* Desktop spring-gliding chapter nav */}
        <nav
          aria-label="章节跳转"
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-full border relative"
          style={{
            backgroundColor: 'var(--a-surface-subtle)',
            borderColor: 'var(--a-border)',
          }}
        >
          {NAV_CHAPTERS.map((ch) => {
            const isActive = activeChapter === ch.id;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToSlide(ch.id);
                }}
                className="relative px-2.5 py-1 rounded-full text-[12px] transition-colors whitespace-nowrap"
                style={{
                  color: isActive ? 'var(--a-cta-ink)' : 'var(--a-ink-2)',
                  fontWeight: isActive ? 600 : 500,
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="annualNavActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full -z-10"
                    style={{ backgroundColor: 'var(--a-cta-bg)' }}
                  />
                )}
                <span className="relative z-10">{ch.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="切换配色方案"
            className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1.5 rounded-full border"
            style={{
              backgroundColor: 'var(--a-surface-subtle)',
              borderColor: 'var(--a-border)',
            }}
          >
            {THEME_LIST.map((t) => {
              const selected = t.id === theme.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTheme(t.id)}
                  title={`${t.code} · ${t.name}`}
                  aria-label={`切换配色：${t.name}`}
                  aria-pressed={selected}
                  className="w-3.5 h-3.5 rounded-full cursor-pointer transition-transform hover:scale-125"
                  style={{
                    background: `linear-gradient(135deg, ${t.swatches[0]} 0 46%, ${t.swatches[2]} 54% 100%)`,
                    boxShadow: selected
                      ? '0 0 0 2px var(--a-bg), 0 0 0 3.5px var(--a-ink)'
                      : 'inset 0 0 0 1px rgba(255,255,255,0.45)',
                    transform: selected ? 'scale(1.2)' : undefined,
                  }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleGlobalAudio}
            aria-pressed={isAnyPlaying}
            className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
            style={{
              backgroundColor: 'var(--a-cta-bg)',
              color: 'var(--a-cta-ink)',
            }}
          >
            <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
              {[5, 9, 7].map((h, i) => (
                <span
                  key={i}
                  className={`w-[2px] rounded-full bg-current ${isAnyPlaying ? 'annual-eq-bar' : 'opacity-60'}`}
                  style={{ height: isAnyPlaying ? `${h}px` : '4px' }}
                />
              ))}
            </span>
            <span>{audioLabel}</span>
          </button>
        </div>
      </header>

      {/* Mobile vertical story progress dots rail (NetEase Cloud Music annual report style) */}
      <aside
        aria-label="移动端页码进度"
        className="lg:hidden fixed right-2 top-1/2 -translate-y-1/2 z-[60] flex flex-col items-center gap-2 py-2 px-1 rounded-full"
      >
        {ALL_SLIDE_IDS.map((id, idx) => {
          const isActive = idx === activeSlideIdx;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onJumpToSlide(id)}
              aria-label={`跳转到第 ${idx + 1} 页`}
              className="w-1.5 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                height: isActive ? '18px' : '6px',
                backgroundColor: isActive ? 'var(--a-accent)' : 'var(--a-dot-off)',
              }}
            />
          );
        })}
      </aside>
    </>
  );
}
