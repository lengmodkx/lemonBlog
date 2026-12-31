'use client';

import { useRef, useState } from 'react';
import { ArrowClockwise, CaretUp } from '@phosphor-icons/react';
import CurvedLoop from '@/components/reactbits/CurvedLoop';
import DecryptedText from '@/components/reactbits/DecryptedText';
import RevealBlock from './RevealBlock';
import { JOURNEYS } from './data';
import type { AnnualThemeConfig } from './themes';

interface JourneySectionProps {
  theme: AnnualThemeConfig;
  motionOK: boolean;
}

export default function JourneySection({ theme, motionOK }: JourneySectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef<{ startX: number; moved: boolean } | null>(null);

  const goTo = (nextIdx: number) => {
    const normalized = (nextIdx + JOURNEYS.length) % JOURNEYS.length;
    setActiveIdx(normalized);
    setFlipped(false);
  };

  const handleFrontDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = { startX: e.clientX, moved: false };
    setIsDragging(true);
    setDragX(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleFrontMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragStateRef.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 8) d.moved = true;
    setDragX(dx);
  };

  const handleFrontUp = () => {
    const d = dragStateRef.current;
    if (!d) return;
    dragStateRef.current = null;
    setIsDragging(false);
    const finalDx = dragX;
    setDragX(0);

    if (Math.abs(finalDx) > 64) {
      goTo(activeIdx + (finalDx < 0 ? 1 : -1));
    } else if (!d.moved) {
      setFlipped((prev) => !prev);
    }
  };

  const handleFrontCancel = () => {
    dragStateRef.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  return (
    <>
      <section id="journey" className="annual-snap-slide relative z-10 lg:py-28">
        <div className="w-[min(920px,calc(100%-36px))] sm:w-[min(920px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
          <RevealBlock className="mb-5 sm:mb-9 text-left sm:text-center">
            <div
              className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-2 sm:mb-3"
              style={{ color: 'var(--a-ink-muted)' }}
            >
              <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent)' }} />
              <DecryptedText text="05 · 八省山河 · FLIP POSTCARD" animateOn="view" sequential={true} speed={30} />
            </div>
            <h2
              className="text-[clamp(1.6rem,3.3vw,2.7rem)] font-bold leading-[1.18] tracking-[-0.03em] text-balance"
              style={{ color: 'var(--a-ink)' }}
            >
              年初许愿见山川湖海，
              <span
                className="font-annual-serif italic font-normal whitespace-nowrap"
                style={{ color: 'var(--a-accent)' }}
              >
                都走到了
              </span>
            </h2>
          </RevealBlock>

          {/* Centered Interactive 3D Flippable & Swipeable Postcard Fan (zero text wall, zero button bar) */}
          <RevealBlock delay={0.08}>
            <div className="relative h-[396px] sm:h-[468px] flex items-center justify-center select-none touch-pan-y">
              {JOURNEYS.map((j, idx) => {
                let rel = idx - activeIdx;
                if (rel > 2) rel -= JOURNEYS.length;
                if (rel < -2) rel += JOURNEYS.length;

                const isFront = rel === 0;
                const offsetX = isFront ? dragX : rel * 74;
                const offsetY = isFront
                  ? -Math.min(18, Math.abs(dragX) * 0.06)
                  : Math.abs(rel) * 14;
                const rot = isFront ? dragX * 0.055 : rel * 7.5;
                const scale = isFront ? 1 : Math.max(0.82, 0.92 - Math.abs(rel) * 0.045);
                const zIndex = 30 - Math.abs(rel) * 5;
                const opacity = Math.abs(rel) > 2 ? 0 : 1 - Math.abs(rel) * 0.16;

                return (
                  <div
                    key={j.id}
                    onPointerDown={isFront ? handleFrontDown : undefined}
                    onPointerMove={isFront ? handleFrontMove : undefined}
                    onPointerUp={isFront ? handleFrontUp : undefined}
                    onPointerCancel={isFront ? handleFrontCancel : undefined}
                    onClick={!isFront ? () => goTo(idx) : undefined}
                    role="button"
                    tabIndex={isFront ? 0 : -1}
                    aria-label={
                      isFront
                        ? `${j.short}，点击翻转查看游记，左右滑动切换`
                        : `切换到 ${j.short}`
                    }
                    onKeyDown={
                      isFront
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setFlipped((prev) => !prev);
                            } else if (e.key === 'ArrowRight') {
                              goTo(activeIdx + 1);
                            } else if (e.key === 'ArrowLeft') {
                              goTo(activeIdx - 1);
                            }
                          }
                        : undefined
                    }
                    className={`journey-flip-scene absolute w-[276px] sm:w-[348px] h-[372px] sm:h-[444px] outline-none ${
                      isFront ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                    }`}
                    style={{
                      zIndex,
                      opacity,
                      transform: `translate3d(${offsetX}px, ${offsetY}px, 0) rotate(${rot}deg) scale(${scale})`,
                      transition:
                        isFront && isDragging
                          ? 'none'
                          : 'transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease',
                    }}
                  >
                    <div className={`journey-flip-inner ${isFront && flipped ? 'is-flipped' : ''}`}>
                      {/* FRONT FACE: Real photograph postcard */}
                      <div
                        className="journey-flip-face border shadow-2xl flex flex-col"
                        style={{
                          backgroundColor: 'var(--a-surface)',
                          borderColor: isFront ? 'var(--a-border-strong)' : 'var(--a-border)',
                        }}
                      >
                        <div className="relative flex-1 min-h-0 overflow-hidden bg-[#141A24]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={j.img}
                            alt={j.short}
                            draggable={false}
                            className="w-full h-full object-cover block pointer-events-none"
                            style={{ objectPosition: j.pos }}
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0"
                            style={{
                              background:
                                'linear-gradient(180deg, rgba(10,14,22,0.30) 0%, rgba(10,14,22,0.02) 45%, rgba(10,14,22,0.78) 100%)',
                            }}
                          />
                          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/25 font-annual-mono text-[10.5px] text-white">
                              {j.alt}
                            </span>
                            {isFront && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/20 font-annual-mono text-[10px] text-white/90">
                                <ArrowClockwise size={11} weight="bold" />
                                <span>轻点翻转</span>
                              </span>
                            )}
                          </div>
                          <div className="absolute bottom-3.5 left-4 right-4 text-white">
                            <div className="font-bold text-lg sm:text-xl tracking-tight drop-shadow">
                              {j.short}
                            </div>
                          </div>
                        </div>

                        <div className="px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
                          <span className="text-xs sm:text-[13px] font-semibold truncate" style={{ color: 'var(--a-ink)' }}>
                            {j.city}
                          </span>
                          <span className="font-annual-mono text-[11px] shrink-0" style={{ color: 'var(--a-ink-muted)' }}>
                            {j.date}
                          </span>
                        </div>
                      </div>

                      {/* BACK FACE: Story, Route Stops & Quote (revealed on click flip!) */}
                      <div
                        className="journey-flip-face journey-flip-back border shadow-2xl p-5 sm:p-6 flex flex-col justify-between"
                        style={{
                          backgroundColor: 'var(--a-surface)',
                          borderColor: 'var(--a-accent)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-annual-mono text-[11px] font-bold"
                            style={{ color: 'var(--a-accent)' }}
                          >
                            2026 · {j.date}
                          </span>
                          <span
                            className="inline-flex items-center gap-1 font-annual-mono text-[10.5px]"
                            style={{ color: 'var(--a-ink-muted)' }}
                          >
                            <ArrowClockwise size={12} weight="bold" />
                            <span>翻回照片</span>
                          </span>
                        </div>

                        <div className="my-auto py-2">
                          <div
                            className="font-annual-mono text-[10.5px] mb-1.5"
                            style={{ color: 'var(--a-ink-muted)' }}
                          >
                            {j.alt} · {j.city}
                          </div>
                          <h3
                            className="text-base sm:text-lg font-bold tracking-tight mb-3"
                            style={{ color: 'var(--a-ink)' }}
                          >
                            {j.title}
                          </h3>

                          <div className="flex flex-wrap items-center gap-1 mb-3.5">
                            {j.stops.map((stop, sIdx) => (
                              <span key={stop} className="inline-flex items-center gap-1">
                                <span
                                  className="px-2 py-0.5 rounded-md text-[11px] font-medium border"
                                  style={{
                                    backgroundColor: 'var(--a-surface-subtle)',
                                    borderColor: 'var(--a-border)',
                                    color: 'var(--a-ink)',
                                  }}
                                >
                                  {stop}
                                </span>
                                {sIdx < j.stops.length - 1 && (
                                  <span className="font-annual-mono text-[10px]" style={{ color: 'var(--a-accent)' }}>
                                    →
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>

                          <p
                            className="text-[12.5px] sm:text-[13.5px] leading-[1.75]"
                            style={{ color: 'var(--a-ink-2)' }}
                          >
                            {j.desc}
                          </p>
                        </div>

                        <blockquote
                          className="p-3 rounded-xl border text-[12px] sm:text-[12.5px] leading-relaxed"
                          style={{
                            backgroundColor: 'var(--a-surface-subtle)',
                            borderColor: 'var(--a-border)',
                            color: 'var(--a-ink)',
                          }}
                        >
                          {j.quote}
                        </blockquote>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Minimal deck indicator below */}
            <div className="flex flex-col items-center gap-2.5 mt-4 sm:mt-6">
              <div className="flex items-center gap-2">
                {JOURNEYS.map((j, i) => (
                  <button
                    key={j.id}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`切换到 ${j.short}`}
                    className="h-1.5 rounded-full transition-all cursor-pointer"
                    style={{
                      width: i === activeIdx ? '26px' : '7px',
                      backgroundColor: i === activeIdx ? 'var(--a-accent)' : 'var(--a-dot-off)',
                    }}
                  />
                ))}
              </div>
              <span className="font-annual-mono text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                0{activeIdx + 1} / 0{JOURNEYS.length} · 点击卡片翻转看游记 · 左右滑动切换
              </span>
            </div>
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

      {/* Interactive draggable React Bits CurvedLoop (desktop rhythm divider between slides) */}
      {motionOK && (
        <div className="hidden lg:block relative z-10 py-5 overflow-hidden opacity-85" aria-hidden="true">
          <CurvedLoop
            marqueeText="365 DAYS UNBROKEN ✦ 21.99B AI TOKENS ✦ 4 LIVE CONCERTS ✦ 8 PROVINCES ✦ ATELIER 67 ✦ 101,508 REPS"
            speed={0.9}
            curveAmount={115}
            interactive={true}
            scrollBoost={0.65}
            fontSize={22}
            fontWeight={600}
            letterSpacing={0.08}
            color={theme.cssVars['--a-ink-2']}
            separatorColor={theme.cssVars['--a-accent']}
            edgeFade={14}
          />
        </div>
      )}
    </>
  );
}
