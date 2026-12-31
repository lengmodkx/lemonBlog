'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretUp } from '@phosphor-icons/react';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import GlareHover from '@/components/reactbits/GlareHover';
import DecryptedText from '@/components/reactbits/DecryptedText';
import CountUp from '@/components/reactbits/CountUp';
import Counter from '@/components/reactbits/Counter';
import RevealBlock from './RevealBlock';
import { CORE_METRIC_CARDS, MONTHS } from './data';
import type { AnnualThemeConfig } from './themes';

interface MetricsSectionProps {
  theme: AnnualThemeConfig;
}

const MAX_ZH = Math.max(...MONTHS.map((m) => m.zh));

export default function MetricsSection({ theme }: MetricsSectionProps) {
  const [selectedMonth, setSelectedMonth] = useState(10); // November peak
  const active = MONTHS[selectedMonth];

  return (
    <section id="metrics" className="annual-snap-slide relative z-10 lg:py-28">
      <div className="w-[min(1140px,calc(100%-36px))] sm:w-[min(1140px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <RevealBlock className="max-w-xl mb-4 sm:mb-8 lg:mb-10">
          <div
            className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-2 sm:mb-3"
            style={{ color: 'var(--a-ink-muted)' }}
          >
            <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent)' }} />
            <DecryptedText text="01 · 全年刻度 · TELEMETRY" animateOn="view" sequential={true} speed={30} />
          </div>
          <h2
            className="text-[clamp(1.5rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-[-0.03em]"
            style={{ color: 'var(--a-ink)' }}
          >
            把 364 天折算成
            <span className="font-annual-serif italic font-normal ml-1.5" style={{ color: 'var(--a-accent)' }}>
              发光的刻度
            </span>
          </h2>
        </RevealBlock>

        {/* 4 Core Metric Spotlight + GlareHover cards (2x2 compact on phone, 4-col on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-3 sm:mb-5">
          {CORE_METRIC_CARDS.map((card, cardIdx) => (
            <RevealBlock key={card.label} delay={cardIdx * 0.06}>
              <GlareHover
                width="100%"
                height="100%"
                background="transparent"
                borderRadius="20px"
                borderColor="transparent"
                glareColor={theme.cssVars['--a-accent']}
                glareOpacity={theme.mode === 'dark' ? 0.16 : 0.22}
                transitionDuration={650}
              >
                <SpotlightCard
                  theme={theme.spotlight.theme}
                  spotlightColor={theme.spotlight.color}
                  intensity={theme.spotlight.intensity}
                  borderGlow={0.75}
                  proximity={160}
                  className="annual-spotlight !p-3.5 sm:!p-5 !rounded-[20px] w-full flex flex-col justify-between gap-3 sm:gap-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs font-medium">
                      <span style={{ color: 'var(--a-ink-2)' }}>{card.label}</span>
                      <span className="font-annual-mono text-[10px] sm:text-[11px] truncate" style={{ color: 'var(--a-ink-muted)' }}>
                        {card.unit}
                      </span>
                    </div>
                    <div
                      className="font-annual-num text-[clamp(1.35rem,2.6vw,2.35rem)] font-bold leading-tight tracking-[-0.03em] mt-1 sm:mt-1.5"
                      style={{ color: 'var(--a-ink)' }}
                    >
                      <CountUp
                        to={card.to}
                        decimals={card.decimals ?? 0}
                        prefix={card.prefix}
                        suffix={card.suffix}
                        separator=","
                        duration={1.15}
                        trigger="view"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-[3px] sm:gap-1 items-end pt-0.5" aria-hidden="true">
                    {card.pattern.map((height, colIdx) => (
                      <div key={colIdx} className="flex flex-col-reverse items-center gap-[3px] sm:gap-1">
                        {Array.from({ length: 6 }, (_, rowIdx) => {
                          const lit = rowIdx < height;
                          const isPeak = lit && colIdx === card.hiCol;
                          return (
                            <motion.span
                              key={rowIdx}
                              initial={{ scale: 0.4, opacity: 0.3 }}
                              whileInView={{ scale: isPeak ? 1.16 : 1, opacity: 1 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{
                                duration: 0.38,
                                delay: colIdx * 0.02 + rowIdx * 0.025,
                                ease: [0.34, 1.44, 0.64, 1],
                              }}
                              className="w-[5px] h-[5px] sm:w-[7px] sm:h-[7px] rounded-full"
                              style={{
                                backgroundColor: isPeak
                                  ? 'var(--a-accent)'
                                  : lit
                                    ? 'var(--a-dot-on)'
                                    : 'var(--a-dot-off)',
                                boxShadow: isPeak ? '0 0 8px var(--a-accent)' : undefined,
                              }}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </GlareHover>
            </RevealBlock>
          ))}
        </div>

        {/* 12-Month Writing Equalizer + Counter Odometer */}
        <RevealBlock delay={0.12}>
          <SpotlightCard
            theme={theme.spotlight.theme}
            spotlightColor={theme.spotlight.color}
            intensity={theme.spotlight.intensity * 0.75}
            borderGlow={0.55}
            className="annual-spotlight !p-4 sm:!p-6 lg:!p-7 !rounded-[22px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5 mb-3 sm:mb-5">
              <div className="text-[13.5px] sm:text-[15px] font-semibold" style={{ color: 'var(--a-ink)' }}>
                12 个月文字点阵声波
                <span className="hidden sm:inline text-xs font-normal ml-2" style={{ color: 'var(--a-ink-muted)' }}>
                  点击任意月份查看记录
                </span>
              </div>
              <span
                className="font-annual-mono text-[11px] sm:text-xs font-semibold"
                style={{ color: 'var(--a-accent)' }}
              >
                PEAK · 11 月 184,376 字
              </span>
            </div>

            <div
              role="tablist"
              aria-label="2026 年 12 个月字数分布"
              className="grid grid-cols-12 gap-0.5 sm:gap-2 items-end pb-3 sm:pb-5 border-b"
              style={{ borderColor: 'var(--a-border)' }}
            >
              {MONTHS.map((m, idx) => {
                const filled = Math.max(1, Math.round((m.zh / MAX_ZH) * 8));
                const isSelected = idx === selectedMonth;
                const isPeak = idx === 10;
                return (
                  <button
                    key={m.m}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`2026 年 ${m.name}，${m.zh.toLocaleString('zh-CN')} 字`}
                    onClick={() => setSelectedMonth(idx)}
                    className="flex flex-col items-center gap-1.5 sm:gap-2 py-1.5 sm:py-2 px-0.5 sm:px-1 rounded-xl border transition-all duration-300 cursor-pointer hover:-translate-y-1"
                    style={{
                      backgroundColor: isSelected ? 'var(--a-surface-2)' : 'transparent',
                      borderColor: isSelected ? 'var(--a-border-strong)' : 'transparent',
                      transform: isSelected ? 'translateY(-3px)' : undefined,
                    }}
                  >
                    <div className="flex flex-col-reverse gap-[3px] sm:gap-1.5 h-[62px] sm:h-[104px] justify-start">
                      {Array.from({ length: 8 }, (_, pip) => {
                        const on = pip < filled;
                        return (
                          <span
                            key={pip}
                            className="w-[5.5px] h-[5.5px] sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300"
                            style={{
                              backgroundColor: !on
                                ? 'var(--a-dot-off)'
                                : isSelected || isPeak
                                  ? 'var(--a-accent)'
                                  : 'var(--a-dot-on)',
                              opacity: on && !isSelected && !isPeak ? 0.55 : 1,
                              transform: on && isSelected ? 'scale(1.12)' : undefined,
                              boxShadow: on && isSelected ? '0 0 8px var(--a-accent)' : undefined,
                            }}
                          />
                        );
                      })}
                    </div>
                    <span
                      className="font-annual-mono text-[9.5px] sm:text-[11.5px]"
                      style={{
                        color: isSelected ? 'var(--a-ink)' : 'var(--a-ink-muted)',
                        fontWeight: isSelected ? 700 : 500,
                      }}
                    >
                      {m.m}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 sm:gap-5 pt-3.5 sm:pt-5">
              <div className="min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.m}
                    initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -5, filter: 'blur(4px)' }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div
                      className="font-annual-mono text-[11px] sm:text-xs font-semibold"
                      style={{ color: 'var(--a-accent)' }}
                    >
                      2026 年 {active.name}
                      {selectedMonth === 10 ? ' · 全年最高燃月' : ''}
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2">
                      {active.chips.map((chip, k) => (
                        <span
                          key={chip}
                          className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-medium border"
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
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="text-right shrink-0">
                <div className="inline-flex items-baseline justify-end">
                  <Counter
                    value={active.zh}
                    locale="en-US"
                    fontSize="clamp(1.35rem, 2.8vw, 2.2rem)"
                    fontWeight={700}
                    textColor={theme.cssVars['--a-ink']}
                    duration={0.55}
                    className="font-annual-num"
                  />
                </div>
                <div className="text-[10.5px] sm:text-[11.5px] mt-0.5" style={{ color: 'var(--a-ink-muted)' }}>
                  当月累计字数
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
