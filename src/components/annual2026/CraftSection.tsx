'use client';

import { useRef, useState } from 'react';
import { CaretUp } from '@phosphor-icons/react';
import Folder from '@/components/reactbits/Folder';
import DecryptedText from '@/components/reactbits/DecryptedText';
import RevealBlock from './RevealBlock';
import { CRAFT_CATEGORIES, type ModalPayload } from './data';
import type { AnnualThemeConfig } from './themes';

interface CraftSectionProps {
  theme: AnnualThemeConfig;
  onOpenModal: (payload: ModalPayload) => void;
}

const FOLDER_PALETTES = ['#E26A4E', '#3FA8CC', '#4A6382'];

export default function CraftSection({ theme, onOpenModal }: CraftSectionProps) {
  const [mobileIdx, setMobileIdx] = useState(0);
  const swipeStartX = useRef<number | null>(null);

  const handleMobileDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
  };

  const handleMobileUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 48) {
      setMobileIdx((prev) => (prev + (dx < 0 ? 1 : -1) + CRAFT_CATEGORIES.length) % CRAFT_CATEGORIES.length);
    }
  };

  return (
    <section id="craft" className="annual-snap-slide relative z-10 lg:py-28">
      <div className="w-[min(1140px,calc(100%-36px))] sm:w-[min(1140px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <RevealBlock className="max-w-xl mb-6 sm:mb-10">
          <div
            className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-2 sm:mb-3"
            style={{ color: 'var(--a-ink-muted)' }}
          >
            <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent)' }} />
            <DecryptedText text="06 · 造物档案 · 3D FOLDERS" animateOn="view" sequential={true} speed={30} />
          </div>
          <h2
            className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-[-0.03em]"
            style={{ color: 'var(--a-ink)' }}
          >
            掀开 2026 的
            <span className="font-annual-serif italic font-normal ml-1.5" style={{ color: 'var(--a-accent)' }}>
              造物档案
            </span>
          </h2>
          <p className="text-xs sm:text-sm mt-2" style={{ color: 'var(--a-ink-2)' }}>
            悬停或点击 3D 玻璃文件夹展开纸页，直接点击任意纸页查看完整档案
          </p>
        </RevealBlock>

        {/* Desktop & Tablet: 3 Sculptural Interactive 3D Glass Folders (no redundant dossier button grid below!) */}
        <RevealBlock delay={0.08} className="hidden md:grid md:grid-cols-3 gap-5">
          {CRAFT_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className="rounded-[26px] p-7 border flex flex-col items-center justify-between gap-6 transition-all duration-300 hover:-translate-y-1.5"
              style={{
                backgroundColor: 'var(--a-surface)',
                borderColor: 'var(--a-border)',
              }}
            >
              <div className="pt-8 pb-2">
                <Folder
                  color={FOLDER_PALETTES[idx]}
                  paperColor={theme.mode === 'dark' ? '#F3ECE0' : '#FFFDF8'}
                  variant="glass"
                  mode="flap"
                  layout="spread"
                  openOn="hover"
                  size={1.22}
                  peek={true}
                  intro={false}
                  tilt={12}
                  bounce={0.5}
                  theme={theme.mode}
                  label={cat.title}
                  items={cat.items.map((it) => ({
                    title: `${it.heroStat} · ${it.title}`,
                    description: it.desc,
                  }))}
                  onItemClick={(_, itemIdx) => {
                    const chosen = cat.items[itemIdx];
                    if (chosen) {
                      onOpenModal({
                        tag: `${cat.code} · ${chosen.tag}`,
                        title: chosen.title,
                        detail: chosen.detail,
                        metrics: chosen.metrics,
                      });
                    }
                  }}
                />
              </div>

              <div className="text-center">
                <div
                  className="font-annual-mono text-[10.5px] tracking-[0.12em] mb-1.5"
                  style={{ color: 'var(--a-accent)' }}
                >
                  {cat.code}
                </div>
                <div className="text-base font-bold" style={{ color: 'var(--a-ink)' }}>
                  {cat.subtitle}
                </div>
                <div className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--a-ink-2)' }}>
                  {cat.summary}
                </div>
              </div>
            </div>
          ))}
        </RevealBlock>

        {/* Mobile (< md): Single Centered Swipeable 3D Glass Folder (auto-fanned so user directly taps any sheet!) */}
        <div
          onPointerDown={handleMobileDown}
          onPointerUp={handleMobileUp}
          className="md:hidden select-none touch-pan-y"
        >
          {(() => {
            const cat = CRAFT_CATEGORIES[mobileIdx];
            return (
              <div
                className="rounded-[24px] p-5 border flex flex-col items-center gap-5"
                style={{
                  backgroundColor: 'var(--a-surface)',
                  borderColor: 'var(--a-border-strong)',
                }}
              >
                <div className="pt-5 pb-1">
                  <Folder
                    key={cat.id}
                    color={FOLDER_PALETTES[mobileIdx]}
                    paperColor={theme.mode === 'dark' ? '#F3ECE0' : '#FFFDF8'}
                    variant="glass"
                    mode="flap"
                    layout="spread"
                    open={true}
                    size={0.86}
                    peek={true}
                    intro={false}
                    tilt={10}
                    bounce={0.45}
                    theme={theme.mode}
                    label={cat.title}
                    items={cat.items.map((it) => ({
                      title: `${it.heroStat} · ${it.title}`,
                      description: it.desc,
                    }))}
                    onItemClick={(_, itemIdx) => {
                      const chosen = cat.items[itemIdx];
                      if (chosen) {
                        onOpenModal({
                          tag: `${cat.code} · ${chosen.tag}`,
                          title: chosen.title,
                          detail: chosen.detail,
                          metrics: chosen.metrics,
                        });
                      }
                    }}
                  />
                </div>

                <div className="text-center">
                  <div
                    className="font-annual-mono text-[10.5px] tracking-[0.12em] mb-1"
                    style={{ color: 'var(--a-accent)' }}
                  >
                    {cat.code} · 0{mobileIdx + 1} / 0{CRAFT_CATEGORIES.length}
                  </div>
                  <div className="text-[15px] font-bold" style={{ color: 'var(--a-ink)' }}>
                    {cat.subtitle}
                  </div>
                  <div className="text-xs mt-1" style={{ color: 'var(--a-ink-2)' }}>
                    {cat.summary}
                  </div>
                </div>
              </div>
            );
          })()}

          <div className="flex flex-col items-center gap-2 mt-4">
            <div className="flex items-center gap-2">
              {CRAFT_CATEGORIES.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setMobileIdx(i)}
                  aria-label={`切换到 ${c.title}`}
                  className="h-1.5 rounded-full transition-all cursor-pointer"
                  style={{
                    width: i === mobileIdx ? '24px' : '7px',
                    backgroundColor: i === mobileIdx ? 'var(--a-accent)' : 'var(--a-dot-off)',
                  }}
                />
              ))}
            </div>
            <span className="font-annual-mono text-[10.5px]" style={{ color: 'var(--a-ink-muted)' }}>
              点击纸页看详情 · 左右滑动切换文件夹
            </span>
          </div>
        </div>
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
