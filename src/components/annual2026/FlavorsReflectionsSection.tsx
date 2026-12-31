'use client';

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CaretUp } from '@phosphor-icons/react';
import RubberSegment from '@/components/reactbits/RubberSegment';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import DecryptedText from '@/components/reactbits/DecryptedText';
import RevealBlock from './RevealBlock';
import { AI_AGENTS_USED, AI_MODELS_TOP, AI_USAGE_LEDGER, REFLECTIONS } from './data';
import type { AnnualThemeConfig } from './themes';

interface FlavorsReflectionsSectionProps {
  theme: AnnualThemeConfig;
  motionOK: boolean;
}

export default function FlavorsReflectionsSection({
  theme,
  motionOK,
}: FlavorsReflectionsSectionProps) {
  const [mobileTab, setMobileTab] = useState<'ai' | 'journal'>('ai');
  const [journalIdx, setJournalIdx] = useState(0);

  // Interactive LiquidDrag pointer gesture + SVG optical refraction state
  const stageRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const dragRef = useRef({ active: false, startX: 0, lastX: 0, dx: 0, vel: 0, moved: false });
  const sweepRafRef = useRef(0);

  const current = REFLECTIONS[journalIdx];

  const setDistort = (amount: number) => {
    const disp = dispRef.current;
    const content = contentRef.current;
    if (!disp || !content || !motionOK) return;
    const clamped = Math.max(0, Math.min(26, amount));
    disp.setAttribute('scale', clamped.toFixed(1));
    content.style.filter = clamped > 0.4 ? 'url(#annualLiquidDragLens)' : 'none';
  };

  const resetVisuals = () => {
    const content = contentRef.current;
    const lens = lensRef.current;
    if (content) {
      content.style.transform = '';
      content.style.opacity = '1';
      content.style.transition = 'transform 0.45s cubic-bezier(0.34, 1.44, 0.64, 1), opacity 0.25s ease';
    }
    if (lens) {
      lens.style.opacity = '0';
    }
    setDistort(0);
  };

  const selectJournalWithSweep = (rawIdx: number, forceDir = 0) => {
    const nextIdx = (rawIdx + REFLECTIONS.length) % REFLECTIONS.length;
    if (nextIdx === journalIdx) {
      resetVisuals();
      return;
    }

    if (!motionOK) {
      setJournalIdx(nextIdx);
      return;
    }

    const dir = forceDir || (nextIdx > journalIdx ? 1 : -1);
    window.cancelAnimationFrame(sweepRafRef.current);
    let t0 = 0;
    const dur = 400;
    let swapped = false;

    const tick = (now: number) => {
      if (!t0) t0 = now;
      const p = Math.min(1, (now - t0) / dur);
      const wave = Math.sin(p * Math.PI);
      if (p >= 0.45 && !swapped) {
        swapped = true;
        setJournalIdx(nextIdx);
      }

      const content = contentRef.current;
      const lens = lensRef.current;
      const xEdge = dir > 0 ? 106 - p * 112 : -6 + p * 112;
      const shift = !swapped ? -dir * p * 30 : dir * (1 - p) * 30;
      const skew = -dir * wave * 5.2;

      if (content) {
        content.style.transition = 'none';
        content.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg) scaleX(${(1 + wave * 0.032).toFixed(3)})`;
        content.style.opacity = (1 - wave * 0.42).toFixed(3);
      }
      if (lens) {
        lens.style.opacity = (wave * 0.92).toFixed(3);
        lens.style.left = `${xEdge.toFixed(1)}%`;
        lens.style.transform = `translate3d(-50%, 0, 0) scaleX(${(0.75 + wave * 0.85).toFixed(3)}) skewX(${(skew * 0.9).toFixed(2)}deg)`;
      }
      setDistort(wave * 17);

      if (p < 1) {
        sweepRafRef.current = window.requestAnimationFrame(tick);
      } else {
        resetVisuals();
      }
    };

    sweepRafRef.current = window.requestAnimationFrame(tick);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    window.cancelAnimationFrame(sweepRafRef.current);
    dragRef.current = { active: true, startX: e.clientX, lastX: e.clientX, dx: 0, vel: 0, moved: false };
    if (contentRef.current) contentRef.current.style.transition = 'none';
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || !stageRef.current) return;
    d.dx = e.clientX - d.startX;
    if (Math.abs(d.dx) > 10) d.moved = true;
    d.vel = e.clientX - d.lastX;
    d.lastX = e.clientX;

    const w = Math.max(200, stageRef.current.clientWidth);
    const norm = Math.max(-1, Math.min(1, d.dx / (w * 0.52)));
    const dampDX = norm * 58;
    const skew = Math.max(-8.5, Math.min(8.5, -norm * 6.5 - d.vel * 0.14));
    const stretch = 1 + Math.min(0.055, Math.abs(norm) * 0.05);

    if (contentRef.current) {
      contentRef.current.style.transform = `translate3d(${dampDX.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg) scaleX(${stretch.toFixed(3)})`;
      contentRef.current.style.opacity = (1 - Math.abs(norm) * 0.34).toFixed(3);
    }
    if (lensRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const relPct = Math.max(6, Math.min(94, ((e.clientX - rect.left) / rect.width) * 100));
      lensRef.current.style.left = `${relPct.toFixed(1)}%`;
      lensRef.current.style.opacity = Math.min(0.95, Math.abs(norm) * 1.4).toFixed(3);
      lensRef.current.style.transform = `translate3d(-50%, 0, 0) scaleX(${(0.75 + Math.abs(norm) * 0.88).toFixed(3)}) skewX(${(skew * 0.85).toFixed(2)}deg)`;
    }
    setDistort(Math.abs(norm) * 19 + Math.min(7, Math.abs(d.vel) * 0.35));
  };

  const handlePointerUp = () => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    if (Math.abs(d.dx) > 42 || Math.abs(d.vel) > 15) {
      const dir = d.dx < 0 ? 1 : -1;
      selectJournalWithSweep(journalIdx + dir, dir);
    } else if (!d.moved) {
      selectJournalWithSweep(journalIdx + 1, 1);
    } else {
      resetVisuals();
    }
  };

  return (
    <section id="truths" className="annual-snap-slide relative z-10 lg:py-28">
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="annualLiquidDragLens" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.042"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="w-[min(1140px,calc(100%-36px))] sm:w-[min(1140px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <RevealBlock className="max-w-3xl mb-4 sm:mb-8 lg:mb-10">
          <div
            className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-2 sm:mb-3"
            style={{ color: 'var(--a-ink-muted)' }}
          >
            <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent)' }} />
            <DecryptedText text="07 · 算力与清醒 · CCUSAGE & REFLECTIONS" animateOn="view" sequential={true} speed={30} />
          </div>
          <h2
            className="text-[clamp(1.38rem,3.2vw,2.55rem)] font-bold leading-[1.16] tracking-[-0.03em]"
            style={{ color: 'var(--a-ink)' }}
          >
            <span className="font-annual-serif italic font-normal mr-1.5" style={{ color: 'var(--a-accent)' }}>
              21.99B
            </span>
            Tokens，与 6 次清醒
          </h2>
        </RevealBlock>

        {/* Mobile sleek 2-way switcher */}
        <div className="lg:hidden mb-3.5">
          <RubberSegment
            items={[
              { value: 'ai', label: 'AI 算力 · 21.99B' },
              { value: 'journal', label: '清醒手记 · 6 则' },
            ]}
            value={mobileTab}
            onChange={(val) => setMobileTab(val as 'ai' | 'journal')}
            trackColor={theme.segment.trackColor}
            thumbColor={theme.segment.thumbColor}
            textColor={theme.segment.textColor}
            activeTextColor={theme.segment.activeTextColor}
            equalSlots={true}
            size="sm"
            radius={999}
            inset={4}
            className="w-full"
            aria-label="切换 AI 算力账单与清醒手记"
          />
        </div>

        <RevealBlock delay={0.08}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] gap-5 items-stretch">
            {/* Left: Real 2026 ccusage AI Token & Model Telemetry (replaces spending & food!) */}
            <SpotlightCard
              theme={theme.spotlight.theme}
              spotlightColor={theme.spotlight.color}
              intensity={theme.spotlight.intensity * 0.7}
              borderGlow={0.5}
              className={`annual-spotlight !p-5 sm:!p-7 !rounded-[24px] flex-col justify-between gap-4 sm:gap-6 ${
                mobileTab === 'ai' ? 'flex' : 'hidden lg:flex'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-3.5 sm:mb-4">
                  <h3 className="text-[15px] sm:text-base font-bold" style={{ color: 'var(--a-ink)' }}>
                    2026 AI 模型消耗 TOP 7
                  </h3>
                  <span className="font-annual-mono text-[10.5px] sm:text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                    ccusage · 188 活跃天
                  </span>
                </div>

                {/* Compact agent chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {AI_AGENTS_USED.map((ag) => (
                    <span
                      key={ag}
                      className="px-2 py-0.5 rounded-md font-annual-mono text-[10px] border"
                      style={{
                        backgroundColor: 'var(--a-surface-subtle)',
                        borderColor: 'var(--a-border)',
                        color: 'var(--a-ink-2)',
                      }}
                    >
                      {ag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col gap-2 sm:gap-2.5">
                  {AI_MODELS_TOP.map((m, i) => (
                    <div
                      key={m.name}
                      className="grid grid-cols-[20px_minmax(108px,148px)_minmax(0,1fr)_52px] items-center gap-2 text-[12px] sm:text-[12.5px]"
                    >
                      <span
                        className="font-annual-mono text-[10.5px] font-bold"
                        style={{ color: i < 3 ? 'var(--a-accent)' : 'var(--a-ink-muted)' }}
                      >
                        0{i + 1}
                      </span>
                      <span className="font-medium truncate" style={{ color: 'var(--a-ink)' }} title={m.name}>
                        {m.name}
                      </span>
                      <span
                        className="block h-[6.5px] rounded-full overflow-hidden"
                        style={{ backgroundColor: 'var(--a-dot-off)' }}
                      >
                        <motion.span
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: m.pct / 100 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.85,
                            delay: i * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            transformOrigin: 'left center',
                            backgroundColor:
                              i === 0
                                ? 'var(--a-accent)'
                                : i < 3
                                  ? 'var(--a-accent-2)'
                                  : 'var(--a-dot-on)',
                            opacity: i < 3 ? 1 : 0.5,
                          }}
                          className="block h-full w-full rounded-full"
                        />
                      </span>
                      <span
                        className="text-right font-annual-mono text-[11px] font-semibold"
                        style={{ color: 'var(--a-ink-2)' }}
                      >
                        {m.displayTokens}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="grid grid-cols-2 pt-4 border-t gap-x-4 gap-y-3"
                style={{ borderColor: 'var(--a-border)' }}
              >
                {AI_USAGE_LEDGER.map((item) => (
                  <div key={item.label}>
                    <div className="text-[10.5px] sm:text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                      {item.label}
                    </div>
                    <div
                      className="font-annual-num text-lg sm:text-xl font-bold tracking-tight mt-0.5"
                      style={{
                        color:
                          item.tone === 'accent'
                            ? 'var(--a-accent)'
                            : item.tone === 'accent2'
                              ? 'var(--a-accent-2)'
                              : 'var(--a-ink)',
                      }}
                    >
                      {item.value}
                    </div>
                    <div className="text-[10.5px] sm:text-[11.5px] leading-snug mt-0.5" style={{ color: 'var(--a-ink-2)' }}>
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Right: Decluttered LiquidDrag Optical Refraction Reader (drag or tap, no button clutter) */}
            <SpotlightCard
              theme={theme.spotlight.theme}
              spotlightColor={theme.spotlight.color}
              intensity={theme.spotlight.intensity * 0.7}
              borderGlow={0.45}
              className={`annual-spotlight !p-5 sm:!p-7 !rounded-[24px] flex-col justify-between gap-5 ${
                mobileTab === 'journal' ? 'flex' : 'hidden lg:flex'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-annual-mono text-[11px] tracking-[0.1em] uppercase"
                  style={{ color: 'var(--a-ink-muted)' }}
                >
                  2026 清醒手记 · LIQUID DRAG
                </span>
                <span
                  className="font-annual-mono text-xs font-bold"
                  style={{ color: 'var(--a-ink)' }}
                >
                  0{journalIdx + 1} / 0{REFLECTIONS.length}
                </span>
              </div>

              <div
                ref={stageRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative flex-1 min-h-[250px] sm:min-h-[280px] flex flex-col justify-center py-3 px-1 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y"
              >
                <div ref={contentRef} className="relative z-10 will-change-transform">
                  <div
                    aria-hidden="true"
                    className="font-annual-serif text-6xl leading-[0.6] mb-3 select-none opacity-25"
                    style={{ color: 'var(--a-accent)' }}
                  >
                    “
                  </div>
                  <div
                    className="font-annual-mono text-[11.5px] font-bold tracking-[0.08em]"
                    style={{ color: 'var(--a-accent)' }}
                  >
                    2026 · {current.date.replace('·', ' · ')}
                  </div>
                  <h3
                    className="text-xl sm:text-[1.45rem] font-bold leading-snug tracking-tight mt-2 mb-3.5"
                    style={{ color: 'var(--a-ink)' }}
                  >
                    {current.title}
                  </h3>
                  <p
                    className="text-[15px] sm:text-[16px] leading-[1.9] max-w-[48ch]"
                    style={{ color: 'var(--a-ink)' }}
                  >
                    {current.body}
                  </p>
                  <p
                    className="text-[13px] leading-[1.72] mt-4 pt-3.5 border-t"
                    style={{ borderColor: 'var(--a-border)', color: 'var(--a-ink-2)' }}
                  >
                    {current.context}
                  </p>
                </div>

                <div
                  ref={lensRef}
                  aria-hidden="true"
                  className="annual-ld-lens"
                  style={{ opacity: 0, left: '50%' }}
                />
              </div>

              <div
                className="flex items-center justify-between gap-3 pt-3.5 border-t"
                style={{ borderColor: 'var(--a-border)' }}
              >
                <span className="font-annual-mono text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                  轻点或左右液态拖拽翻页
                </span>
                <div className="flex items-center gap-1.5">
                  {REFLECTIONS.map((r, i) => (
                    <button
                      key={r.date}
                      type="button"
                      onClick={() => selectJournalWithSweep(i)}
                      aria-label={`切换到 ${r.date}`}
                      className="h-1.5 rounded-full transition-all cursor-pointer"
                      style={{
                        width: i === journalIdx ? '24px' : '7px',
                        backgroundColor: i === journalIdx ? 'var(--a-accent)' : 'var(--a-dot-off)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </SpotlightCard>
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
