'use client';

import { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretUp, Pause, Play, SkipBack, SkipForward, SpeakerHigh } from '@phosphor-icons/react';
import DecryptedText from '@/components/reactbits/DecryptedText';
import RevealBlock from './RevealBlock';
import { CONCERTS, CONCERT_BG_SRC } from './data';
import type { AnnualThemeConfig } from './themes';

interface ConcertsSectionProps {
  theme: AnnualThemeConfig;
  concertIdx: number;
  isConcertPlaying: boolean;
  currentTime: number;
  duration: number;
  statusTag: string;
  onSelectConcert: (idx: number, autoPlay: boolean) => void;
  onTogglePlay: () => void;
  onScrub: (percent: number) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function ConcertsSection({
  theme,
  concertIdx,
  isConcertPlaying,
  currentTime,
  duration,
  statusTag,
  onSelectConcert,
  onTogglePlay,
  onScrub,
}: ConcertsSectionProps) {
  const active = CONCERTS[concertIdx];
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const swipeStartX = useRef<number | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, input')) return;
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 48) {
      onSelectConcert(concertIdx + (dx < 0 ? 1 : -1), isConcertPlaying);
    }
  };

  return (
    <section id="concerts" className="annual-snap-slide relative z-10 lg:py-28">
      <div className="w-[min(860px,calc(100%-36px))] sm:w-[min(860px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <RevealBlock className="mb-6 sm:mb-10 text-left sm:text-center">
          <div
            className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-2.5 sm:mb-3"
            style={{ color: 'var(--a-ink-muted)' }}
          >
            <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent)' }} />
            <DecryptedText text="02 · 现场原声 · LIVE STAGE" animateOn="view" sequential={true} speed={30} />
          </div>
          <h2
            className="text-[clamp(1.65rem,3.4vw,2.75rem)] font-bold leading-[1.16] tracking-[-0.03em]"
            style={{ color: 'var(--a-ink)' }}
          >
            有些声音，要
            <span className="font-annual-serif italic font-normal mx-1" style={{ color: 'var(--a-accent)' }}>
              现场
            </span>
            才算数
          </h2>
          <p className="text-xs sm:text-sm mt-2" style={{ color: 'var(--a-ink-muted)' }}>
            4 场现场演出与 1 夜高原民谣 · 点击上一首 / 下一首或左右滑动切换原声
          </p>
        </RevealBlock>

        {/* Single Centered Atmospheric Stage Player (no redundant 5-row tracklist) */}
        <RevealBlock delay={0.08}>
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative rounded-[28px] overflow-hidden min-h-[400px] sm:min-h-[460px] p-5 sm:p-8 flex flex-col justify-between border isolate text-white shadow-2xl select-none touch-pan-y"
            style={{ borderColor: 'var(--a-border-strong)' }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out"
              style={{
                backgroundImage: `url(${CONCERT_BG_SRC})`,
                transform: isConcertPlaying ? 'scale(1.09)' : 'scale(1.03)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(160deg, rgba(10,12,20,0.44) 0%, rgba(10,12,20,0.88) 100%)',
              }}
            />

            {/* Top HUD */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 backdrop-blur-md border border-white/20 font-annual-mono text-[11px] tracking-wider">
                <SpeakerHigh size={13} weight="bold" />
                <span>LIVE {active.num} / 0{CONCERTS.length}</span>
              </span>

              <div className="flex items-end gap-1 h-7" aria-hidden="true">
                {[12, 22, 28, 18, 24].map((h, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full ${isConcertPlaying ? 'annual-eq-bar' : ''}`}
                    style={{
                      height: isConcertPlaying ? `${h}px` : '6px',
                      backgroundColor: 'var(--a-accent)',
                      transition: 'height 0.3s ease',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Frosted Glass Stage Console */}
            <div className="relative z-10 rounded-[22px] p-5 sm:p-6 bg-[#0e111b]/78 backdrop-blur-xl border border-white/15 flex flex-col gap-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.num}
                  initial={{ opacity: 0, x: 14, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: -14, filter: 'blur(5px)' }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center gap-4 mb-3.5">
                    <div
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-annual-mono font-bold text-base sm:text-lg shrink-0"
                      style={{
                        backgroundColor: 'var(--a-accent)',
                        color: theme.mode === 'dark' ? '#090A0F' : '#FFFFFF',
                      }}
                    >
                      {active.num}
                    </div>
                    <div className="min-w-0">
                      <div className="text-base sm:text-xl font-bold leading-snug">{active.title}</div>
                      <div className="text-xs sm:text-[13px] text-white/70 mt-1">
                        {active.venue} · {active.date}
                      </div>
                    </div>
                  </div>

                  <p className="text-[13.5px] sm:text-[15px] leading-[1.8] text-white/90">
                    {active.quote}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div>
                <div className="flex items-center gap-3">
                  <span className="font-annual-mono text-[11px] text-white/70 w-10">
                    {formatTime(currentTime)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.5}
                    value={progressPct}
                    onChange={(e) => onScrub(Number(e.target.value))}
                    aria-label="音频播放进度"
                    className="annual-range flex-1"
                  />
                  <span className="font-annual-mono text-[11px] text-white/70 w-10 text-right">
                    {duration > 0 ? formatTime(duration) : active.durationLabel}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 mt-4">
                  <div className="min-w-0">
                    <div className="font-annual-mono text-[11px] text-white/75 truncate">
                      {statusTag || active.tag}
                    </div>
                    {/* Minimal progress dots */}
                    <div className="flex items-center gap-1.5 mt-2">
                      {CONCERTS.map((c, idx) => (
                        <button
                          key={c.num}
                          type="button"
                          onClick={() => onSelectConcert(idx, isConcertPlaying)}
                          aria-label={`切换到 ${c.title}`}
                          className="h-1.5 rounded-full transition-all cursor-pointer"
                          style={{
                            width: idx === concertIdx ? '22px' : '7px',
                            backgroundColor:
                              idx === concertIdx ? 'var(--a-accent)' : 'rgba(255,255,255,0.28)',
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectConcert(concertIdx - 1, true)}
                      aria-label="上一首"
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-transform active:scale-95"
                    >
                      <SkipBack size={17} weight="fill" />
                    </button>
                    <button
                      type="button"
                      onClick={onTogglePlay}
                      aria-label={isConcertPlaying ? '暂停播放' : '播放现场原声'}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-[#111521] hover:scale-105 flex items-center justify-center cursor-pointer transition-transform active:scale-95 shadow-lg"
                    >
                      {isConcertPlaying ? <Pause size={20} weight="fill" /> : <Play size={20} weight="fill" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectConcert(concertIdx + 1, true)}
                      aria-label="下一首"
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer transition-transform active:scale-95"
                    >
                      <SkipForward size={17} weight="fill" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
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
  );
}
