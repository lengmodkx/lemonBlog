'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretUp } from '@phosphor-icons/react';
import SplitFlapText from '@/components/reactbits/SplitFlapText';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import DecryptedText from '@/components/reactbits/DecryptedText';
import RevealBlock from './RevealBlock';
import { MIDNIGHT_BG_SRC, NIGHT_MOMENTS } from './data';
import type { AnnualThemeConfig } from './themes';

interface MomentsSectionProps {
  theme: AnnualThemeConfig;
}

export default function MomentsSection({ theme }: MomentsSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = NIGHT_MOMENTS[activeIdx];
  const swipeRef = useRef<{ x: number; moved: boolean } | null>(null);

  const stepMoment = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + NIGHT_MOMENTS.length) % NIGHT_MOMENTS.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    swipeRef.current = { x: e.clientX, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeRef.current) return;
    if (Math.abs(e.clientX - swipeRef.current.x) > 12) {
      swipeRef.current.moved = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeRef.current) return;
    const dx = e.clientX - swipeRef.current.x;
    const moved = swipeRef.current.moved;
    swipeRef.current = null;
    if (Math.abs(dx) > 42) {
      stepMoment(dx < 0 ? 1 : -1);
    } else if (!moved) {
      // Tap directly on clock / panel advances smoothly to next moment
      stepMoment(1);
    }
  };

  return (
    <section id="midnight" className="annual-snap-slide relative z-10 lg:py-28">
      <div className="w-[min(1040px,calc(100%-36px))] sm:w-[min(1040px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <RevealBlock className="max-w-xl mb-5 sm:mb-10">
          <div
            className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-2 sm:mb-3"
            style={{ color: 'var(--a-ink-muted)' }}
          >
            <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent)' }} />
            <DecryptedText text="04 · 昼夜时刻 · SPLIT-FLAP" animateOn="view" sequential={true} speed={30} />
          </div>
          <h2
            className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-[-0.03em]"
            style={{ color: 'var(--a-ink)' }}
          >
            晨光与深夜的
            <span className="font-annual-serif italic font-normal ml-1.5" style={{ color: 'var(--a-accent)' }}>
              时间刻度
            </span>
          </h2>
        </RevealBlock>

        {/* Zero-button-clutter direct interaction: click clock or swipe left/right */}
        <RevealBlock delay={0.08}>
          <SpotlightCard
            theme={theme.spotlight.theme}
            spotlightColor={theme.spotlight.color}
            intensity={theme.spotlight.intensity * 0.7}
            borderGlow={0.55}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="annual-spotlight !p-5 sm:!p-7 !rounded-[24px] cursor-pointer select-none touch-pan-y"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-6 lg:gap-9 items-center">
              {/* Left: Clickable Mechanical SplitFlapText Board */}
              <div
                className="relative rounded-[20px] px-4 py-6 sm:py-8 overflow-hidden flex flex-col items-center gap-4 sm:gap-5 border isolate transition-transform duration-200 active:scale-[0.99]"
                style={{ borderColor: 'rgba(255, 255, 255, 0.14)' }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${MIDNIGHT_BG_SRC})` }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0b0e18]/72 backdrop-blur-[6px]"
                />

                <div className="relative z-10 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.1em] text-white/75 text-center">
                  {active.badge}
                </div>

                <div className="relative z-10 py-1">
                  <SplitFlapText
                    text={active.time}
                    padTo={5}
                    charset="0123456789:"
                    flipsPerChar={3}
                    flipDuration={0.1}
                    stagger={0.05}
                    glare={0.45}
                    depth={0.85}
                    intro={false}
                    tileColor={theme.flap.tileColor}
                    textColor={theme.flap.textColor}
                    fontSize="clamp(2.2rem, 5vw, 3.6rem)"
                    tileRadius={12}
                    gap={7}
                    aria-label={`时刻 ${active.time}`}
                  />
                </div>

                <div className="relative z-10 w-full max-w-[330px]">
                  <div className="flex h-2 rounded-full overflow-hidden gap-1">
                    <span style={{ width: '7.4%', backgroundColor: '#2DD4BF' }} />
                    <span style={{ width: '48.3%', backgroundColor: '#F2C46D' }} />
                    <span style={{ width: '31.5%', backgroundColor: '#F57F42' }} />
                    <span style={{ width: '12.8%', backgroundColor: '#F04444' }} />
                  </div>
                  <div className="flex justify-between font-annual-mono text-[10px] sm:text-[10.5px] text-white/75 mt-2">
                    <span>好 22</span>
                    <span>一般 144</span>
                    <span>差 94</span>
                    <span>很差 38</span>
                  </div>
                </div>
              </div>

              {/* Right: Clean Narrative + Timeline Indicator (no 4-button row) */}
              <div className="flex flex-col justify-between gap-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, x: 12, filter: 'blur(5px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: -12, filter: 'blur(5px)' }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div
                      className="font-annual-mono text-xs font-semibold mb-2"
                      style={{ color: 'var(--a-accent)' }}
                    >
                      MOMENT 0{activeIdx + 1} / 0{NIGHT_MOMENTS.length} · {active.tab}
                    </div>
                    <h3
                      className="text-lg sm:text-2xl font-bold tracking-tight"
                      style={{ color: 'var(--a-ink)' }}
                    >
                      {active.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {active.chips.map((chip, k) => (
                        <span
                          key={chip}
                          className="px-3 py-1 rounded-full text-xs font-medium border"
                          style={{
                            backgroundColor: k === 0 ? 'var(--a-accent-soft)' : 'var(--a-surface-subtle)',
                            borderColor: k === 0 ? 'var(--a-accent)' : 'var(--a-border)',
                            color: k === 0 ? 'var(--a-accent)' : 'var(--a-ink)',
                          }}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <blockquote
                      className="mt-4 sm:mt-5 p-3.5 sm:p-4 rounded-2xl border text-[13.5px] sm:text-[14px] leading-[1.76]"
                      style={{
                        backgroundColor: 'var(--a-surface-subtle)',
                        borderColor: 'var(--a-border)',
                        color: 'var(--a-ink)',
                      }}
                    >
                      {active.foot}
                    </blockquote>
                  </motion.div>
                </AnimatePresence>

                <div
                  className="flex items-center justify-between pt-3 border-t"
                  style={{ borderColor: 'var(--a-border)' }}
                >
                  <span className="font-annual-mono text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                    轻点时钟或左右滑动翻页
                  </span>
                  <div className="flex items-center gap-1.5">
                    {NIGHT_MOMENTS.map((m, i) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIdx(i);
                        }}
                        aria-label={`切换到 ${m.tab}`}
                        className="h-1.5 rounded-full transition-all cursor-pointer"
                        style={{
                          width: i === activeIdx ? '24px' : '7px',
                          backgroundColor: i === activeIdx ? 'var(--a-accent)' : 'var(--a-dot-off)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </RevealBlock>
      </div>

      <div
        aria-hidden="true"
        className="lg:hidden absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 font-annual-mono text-[10px] annual-swipe-cue"
        style={{ color: 'var(--a-ink-muted)' }}
      >
        <CaretUp size={12} weight="bold" />
        <span>上滑下一页</span>
      </div>
    </section>
  );
}
