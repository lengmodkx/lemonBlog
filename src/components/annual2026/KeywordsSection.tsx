'use client';

import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CaretUp } from '@phosphor-icons/react';
import TrueFocus from '@/components/reactbits/TrueFocus';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import GlareHover from '@/components/reactbits/GlareHover';
import DecryptedText from '@/components/reactbits/DecryptedText';
import RevealBlock from './RevealBlock';
import { BENTO_STORIES, TRUE_FOCUS_ITEMS, type ModalPayload } from './data';
import type { AnnualThemeConfig } from './themes';

interface KeywordsSectionProps {
  theme: AnnualThemeConfig;
  onOpenModal: (payload: ModalPayload) => void;
}

const KEYWORD_SENTENCE = TRUE_FOCUS_ITEMS.map((item) => item.word).join(' ');

export default function KeywordsSection({ theme, onOpenModal }: KeywordsSectionProps) {
  const [focusIdx, setFocusIdx] = useState(0);
  const handleActiveChange = useCallback((idx: number) => {
    setFocusIdx(idx);
  }, []);

  const currentKeyword = TRUE_FOCUS_ITEMS[focusIdx] ?? TRUE_FOCUS_ITEMS[0];

  return (
    <section id="warmth" className="annual-snap-slide relative z-10 lg:py-28">
      <div className="w-[min(1140px,calc(100%-36px))] sm:w-[min(1140px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <RevealBlock className="max-w-xl mb-4 sm:mb-8 lg:mb-10">
          <div
            className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-2 sm:mb-3"
            style={{ color: 'var(--a-ink-muted)' }}
          >
            <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent)' }} />
            <DecryptedText text="08 · 珍藏片段 · TRUE FOCUS" animateOn="view" sequential={true} speed={30} />
          </div>
          <h2
            className="text-[clamp(1.5rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-[-0.03em]"
            style={{ color: 'var(--a-ink)' }}
          >
            没写进 OKR 的
            <span className="font-annual-serif italic font-normal ml-1.5" style={{ color: 'var(--a-accent)' }}>
              珍藏片段
            </span>
          </h2>
        </RevealBlock>

        {/* Real React Bits TrueFocus */}
        <RevealBlock delay={0.06}>
          <SpotlightCard
            theme={theme.spotlight.theme}
            spotlightColor={theme.spotlight.color}
            intensity={theme.spotlight.intensity * 0.65}
            borderGlow={0.5}
            className="annual-spotlight !px-4 !py-5 sm:!px-8 sm:!py-10 !rounded-[22px] mb-3 sm:mb-5 flex flex-col items-center text-center gap-3 sm:gap-5"
          >
            <div
              className="font-annual-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase"
              style={{ color: 'var(--a-ink-muted)' }}
            >
              2026 四大关键词 · 悬停或点击定焦
            </div>

            <div className="py-1 sm:py-2" style={{ color: 'var(--a-ink)' }}>
              <TrueFocus
                sentence={KEYWORD_SENTENCE}
                separator=" "
                focusStyle="brackets"
                easing="spring"
                blurAmount={4}
                unfocusedOpacity={0.36}
                borderColor={theme.cssVars['--a-accent']}
                glowColor={theme.cssVars['--a-accent-soft']}
                animationDuration={0.45}
                pauseBetweenAnimations={2.4}
                cornerSize={13}
                borderWidth={2.5}
                wordClassName="text-[1.45rem] sm:text-[2.4rem] md:text-[2.85rem] font-extrabold tracking-tight px-1"
                onActiveChange={handleActiveChange}
              />
            </div>

            <div className="min-h-[24px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentKeyword.word}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="text-xs sm:text-[14.5px] leading-relaxed max-w-2xl text-balance"
                  style={{ color: 'var(--a-ink-2)' }}
                >
                  {currentKeyword.caption}
                </motion.p>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </RevealBlock>

        {/* Asymmetric 12-column Bento Grid (2x2 compact on phone!) */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-2.5 sm:gap-4">
          {BENTO_STORIES.map((story, idx) => {
            const accentColor =
              story.tone === 'accent'
                ? 'var(--a-accent)'
                : story.tone === 'accent2'
                  ? 'var(--a-accent-2)'
                  : 'var(--a-ink)';

            return (
              <RevealBlock
                key={story.id}
                delay={idx * 0.06}
                className={story.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'}
              >
                <GlareHover
                  width="100%"
                  height="100%"
                  background="transparent"
                  borderRadius="20px"
                  borderColor="transparent"
                  glareColor={
                    story.tone === 'accent2' ? theme.cssVars['--a-accent-2'] : theme.cssVars['--a-accent']
                  }
                  glareOpacity={theme.mode === 'dark' ? 0.16 : 0.22}
                  transitionDuration={650}
                >
                  <SpotlightCard
                    theme={theme.spotlight.theme}
                    spotlightColor={
                      story.tone === 'accent2' ? theme.cssVars['--a-accent-2'] : theme.spotlight.color
                    }
                    intensity={theme.spotlight.intensity}
                    borderGlow={0.75}
                    proximity={160}
                    className="annual-spotlight !p-0 !rounded-[20px] w-full h-full transition-transform duration-300 hover:-translate-y-1"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          tag: story.tag,
                          title: `${story.big} · ${story.sub}`,
                          detail: story.detail,
                          metrics: story.metrics,
                        })
                      }
                      className="w-full h-full text-left p-3.5 sm:p-6 flex flex-col justify-between gap-3 sm:gap-5 cursor-pointer"
                    >
                      <div>
                        <div
                          className="font-annual-mono text-[9.5px] sm:text-[11px] font-semibold tracking-wider mb-1.5 sm:mb-2 truncate"
                          style={{ color: story.tone === 'default' ? 'var(--a-ink-muted)' : accentColor }}
                        >
                          {story.tag}
                        </div>
                        <div
                          className="font-annual-num text-xl sm:text-[2rem] font-bold tracking-tight leading-tight"
                          style={{ color: accentColor }}
                        >
                          {story.big}
                        </div>
                        <p className="text-[11.5px] sm:text-[13.5px] mt-1 sm:mt-1.5 line-clamp-2" style={{ color: 'var(--a-ink-2)' }}>
                          {story.sub}
                        </p>
                      </div>

                      <div
                        className="pt-2 sm:pt-3 border-t flex items-center justify-between font-annual-mono text-[10px] sm:text-[11px]"
                        style={{ borderColor: 'var(--a-border)', color: 'var(--a-ink-muted)' }}
                      >
                        <span className="truncate">查看片段</span>
                        <ArrowUpRight size={13} weight="bold" style={{ color: 'var(--a-accent)' }} />
                      </div>
                    </button>
                  </SpotlightCard>
                </GlareHover>
              </RevealBlock>
            );
          })}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="lg:hidden absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 font-annual-mono text-[10px] annual-swipe-cue"
        style={{ color: 'var(--a-ink-muted)' }}
      >
        <CaretUp size={12} weight="bold" />
        <span>上滑终章</span>
      </div>
    </section>
  );
}
