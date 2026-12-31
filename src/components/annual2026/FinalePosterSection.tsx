'use client';

import Link from 'next/link';
import { ArrowClockwise, ArrowUp } from '@phosphor-icons/react';
import BorderGlow from '@/components/reactbits/BorderGlow';
import TiltedCard from '@/components/reactbits/TiltedCard';
import ShinyText from '@/components/reactbits/ShinyText';
import DecryptedText from '@/components/reactbits/DecryptedText';
import Magnet from '@/components/reactbits/Magnet';
import RevealBlock from './RevealBlock';
import { THEME_LIST, type AnnualThemeConfig, type AnnualThemeId } from './themes';

interface FinalePosterSectionProps {
  theme: AnnualThemeConfig;
  motionOK: boolean;
  onSelectTheme: (id: AnnualThemeId) => void;
  onBackToTop: () => void;
}

export default function FinalePosterSection({
  theme,
  motionOK,
  onSelectTheme,
  onBackToTop,
}: FinalePosterSectionProps) {
  return (
    <section id="poster" className="annual-snap-slide relative z-10 lg:py-28 lg:pb-28">
      <div className="w-[min(1140px,calc(100%-36px))] sm:w-[min(1140px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-5 sm:gap-10 lg:gap-12 items-center">
          {/* Left: Interactive 3D Flippable Collector Vinyl Card */}
          <RevealBlock>
            <div className="w-full max-w-[490px] mx-auto lg:mx-0">
              <div className="h-[310px] sm:h-[456px]">
                <TiltedCard
                  containerWidth="100%"
                  containerHeight="100%"
                  imageWidth="100%"
                  imageHeight="100%"
                  rotateAmplitude={10}
                  scaleOnHover={1.015}
                  glare={0.38}
                  glareColor={theme.cssVars['--a-accent']}
                  radius={26}
                  flipOnClick={true}
                  floating={motionOK}
                  intro={false}
                  showTooltip={false}
                  captionText="点击翻转查看 2026 唱片封底"
                  backContent={
                    <BorderGlow
                      glowColor={theme.borderGlow.glowColor}
                      backgroundColor={theme.borderGlow.backgroundColor}
                      colors={theme.borderGlow.colors}
                      borderRadius={26}
                      glowRadius={36}
                      glowIntensity={theme.mode === 'dark' ? 0.9 : 0.65}
                      fillOpacity={theme.mode === 'dark' ? 0.34 : 0.24}
                      animated={motionOK}
                      className="w-full h-full"
                    >
                      <div className="w-full h-full p-5 sm:p-7 flex flex-col justify-between">
                        <div
                          className="flex items-center justify-between font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.1em]"
                          style={{ color: 'var(--a-ink-muted)' }}
                        >
                          <span>SIDE B · LINER NOTES</span>
                          <span className="inline-flex items-center gap-1" style={{ color: 'var(--a-accent)' }}>
                            <ArrowClockwise size={13} weight="bold" />
                            <span>翻回正面</span>
                          </span>
                        </div>

                        <div className="space-y-3 my-auto">
                          <div
                            className="font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase"
                            style={{ color: 'var(--a-accent)' }}
                          >
                            28 → 29 岁 · 给自己的唱片内页
                          </div>
                          <blockquote
                            className="text-sm sm:text-[17px] leading-[1.82] font-medium"
                            style={{ color: 'var(--a-ink)' }}
                          >
                            “我们从来没有弄丢当年那个年轻的自己，只是学会了给他披一件更抗风、更挡雨的衣裳，然后并肩走向更远的地方。”
                          </blockquote>
                          <p className="hidden sm:block text-[13.5px] leading-[1.8]" style={{ color: 'var(--a-ink-2)' }}>
                            从 1 月呼和浩特的失真吉他，到 10 月青甘 3,817 米的雪峰垭口，再到 21.94B AI 算力协同与年底开源的 Atelier 67——这一年所有认真生活过的证据，都在这里。
                          </p>
                        </div>

                        <div
                          className="pt-3 border-t flex items-center justify-between font-annual-mono text-[10.5px]"
                          style={{ borderColor: 'var(--a-border)', color: 'var(--a-ink-muted)' }}
                        >
                          <span>LEMON ARCHIVE · 2026</span>
                          <span>364 / 364 DAYS</span>
                        </div>
                      </div>
                    </BorderGlow>
                  }
                >
                  <BorderGlow
                    glowColor={theme.borderGlow.glowColor}
                    backgroundColor={theme.borderGlow.backgroundColor}
                    colors={theme.borderGlow.colors}
                    borderRadius={26}
                    glowRadius={40}
                    glowIntensity={theme.mode === 'dark' ? 0.92 : 0.65}
                    fillOpacity={theme.mode === 'dark' ? 0.34 : 0.24}
                    animated={motionOK}
                    className="w-full h-full"
                  >
                    <div className="w-full h-full p-5 sm:p-7 flex flex-col justify-between">
                      <div
                        className="flex items-center justify-between font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.1em]"
                        style={{ color: 'var(--a-ink-muted)' }}
                      >
                        <span>2026 DIARY WRAPPED</span>
                        <span className="inline-flex items-center gap-1" style={{ color: 'var(--a-accent)' }}>
                          <ArrowClockwise size={13} weight="bold" />
                          <span>点击翻转封底</span>
                        </span>
                      </div>

                      <div>
                        <div className="text-[11.5px] sm:text-xs font-semibold" style={{ color: 'var(--a-accent)' }}>
                          Lemon 的 2026 年度人生角色
                        </div>
                        <h2 className="text-[1.45rem] sm:text-[clamp(1.85rem,3vw,2.4rem)] font-bold leading-tight mt-0.5 sm:mt-1">
                          <ShinyText
                            text="清醒的夜航筑城者"
                            color={theme.cssVars['--a-ink']}
                            shineColor={theme.cssVars['--a-accent']}
                            speed={4.5}
                          />
                        </h2>
                        <p className="hidden sm:block text-[13.5px] leading-[1.72] mt-2" style={{ color: 'var(--a-ink-2)' }}>
                          一面写着 77.4 万字的系统与秩序，一面奔赴 3,817 米的雪山与四场摇滚现场。
                        </p>

                        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                          {['# 清醒', '# 创造', '# 远行', '# 重启'].map((kw) => (
                            <span
                              key={kw}
                              className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold border"
                              style={{
                                backgroundColor: 'var(--a-surface-subtle)',
                                borderColor: 'var(--a-border)',
                                color: 'var(--a-ink)',
                              }}
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className="grid grid-cols-2 gap-2.5 sm:gap-3.5 py-2.5 sm:py-3.5 border-y"
                        style={{ borderColor: 'var(--a-border)' }}
                      >
                        <div>
                          <div className="font-annual-num text-lg sm:text-2xl font-bold" style={{ color: 'var(--a-ink)' }}>
                            364 天
                          </div>
                          <div className="text-[10px] sm:text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                            774,116 全年字数
                          </div>
                        </div>
                        <div>
                          <div className="font-annual-num text-lg sm:text-2xl font-bold" style={{ color: 'var(--a-accent)' }}>
                            21.94B
                          </div>
                          <div className="text-[10px] sm:text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                            AI Tokens · 188 天
                          </div>
                        </div>
                        <div>
                          <div className="font-annual-num text-lg sm:text-2xl font-bold" style={{ color: 'var(--a-ink)' }}>
                            101,508 次
                          </div>
                          <div className="text-[10px] sm:text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                            141 天挥汗 + 52.4km
                          </div>
                        </div>
                        <div>
                          <div className="font-annual-num text-lg sm:text-2xl font-bold" style={{ color: 'var(--a-accent-2)' }}>
                            3,817 m
                          </div>
                          <div className="text-[10px] sm:text-[11px]" style={{ color: 'var(--a-ink-muted)' }}>
                            跨越 8 省市 · 4 场 Live
                          </div>
                        </div>
                      </div>

                      <div className="hidden sm:flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="font-annual-mono text-[10.5px]" style={{ color: 'var(--a-ink-muted)' }}>
                            年度双面主题曲
                          </div>
                          <div className="text-[12.5px] font-semibold mt-0.5 truncate" style={{ color: 'var(--a-ink)' }}>
                            Side A《继续撒点野》/ Side B《见山川湖海》
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`w-8 h-8 rounded-full shrink-0 relative ${motionOK ? 'annual-spin-slow' : ''}`}
                          style={{
                            background:
                              'radial-gradient(circle, var(--a-accent) 0 28%, #161923 30% 62%, #2c3142 64% 66%, #141720 68% 100%)',
                          }}
                        >
                          <span className="absolute inset-[12px] rounded-full bg-white" />
                        </span>
                      </div>
                    </div>
                  </BorderGlow>
                </TiltedCard>
              </div>
            </div>
          </RevealBlock>

          {/* Right: Closing wish + 4-theme switcher + Magnetic return controls */}
          <RevealBlock delay={0.1}>
            <div
              className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-2 sm:mb-3"
              style={{ color: 'var(--a-ink-muted)' }}
            >
              <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent)' }} />
              <DecryptedText text="09 · TO 2027 · FINALE" animateOn="view" sequential={true} speed={30} />
            </div>

            <h2
              className="text-[clamp(1.5rem,3.4vw,2.75rem)] font-bold leading-[1.16] tracking-[-0.03em] mb-2 sm:mb-3.5"
              style={{ color: 'var(--a-ink)' }}
            >
              新年快乐。
              <br />
              这一次，不说“
              <span className="font-annual-serif italic font-normal" style={{ color: 'var(--a-accent)' }}>
                再接再厉
              </span>
              ”
            </h2>

            <p className="text-[13.5px] sm:text-[15.5px] leading-[1.76] max-w-[46ch]" style={{ color: 'var(--a-ink-2)' }}>
              二十九岁不必急着写完所有答案。带着这一年的清醒与轻盈，奔赴三十岁的山海。
            </p>

            {/* 4-Palette Theme Selector */}
            <div className="mt-4 sm:mt-7">
              <div className="font-annual-mono text-[10.5px] sm:text-[11.5px] mb-2 sm:mb-3" style={{ color: 'var(--a-ink-muted)' }}>
                切换 4 套唱片配色（全页动效实时联动）
              </div>
              <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                {THEME_LIST.map((t) => {
                  const selected = t.id === theme.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSelectTheme(t.id)}
                      aria-pressed={selected}
                      className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl border text-left transition-all duration-300 cursor-pointer hover:-translate-y-1"
                      style={{
                        backgroundColor: 'var(--a-surface)',
                        borderColor: selected ? 'var(--a-accent)' : 'var(--a-border)',
                        boxShadow: selected ? '0 0 0 2px var(--a-accent-soft)' : undefined,
                      }}
                    >
                      <div className="flex h-3 sm:h-4 rounded overflow-hidden mb-1.5 sm:mb-2 border border-black/10">
                        {t.swatches.map((hex) => (
                          <span key={hex} className="flex-1" style={{ backgroundColor: hex }} />
                        ))}
                      </div>
                      <div className="text-[10.5px] sm:text-xs font-bold truncate" style={{ color: 'var(--a-ink)' }}>
                        {t.name}
                      </div>
                      <div className="hidden sm:block font-annual-mono text-[10px] mt-0.5" style={{ color: 'var(--a-ink-muted)' }}>
                        {t.enName}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-5 sm:mt-7">
              <Magnet padding={30} magnetStrength={4} disabled={!motionOK}>
                <button
                  type="button"
                  onClick={onBackToTop}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 min-h-[42px] sm:min-h-[46px] rounded-full text-xs sm:text-sm font-semibold cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-[0.97]"
                  style={{
                    backgroundColor: 'var(--a-cta-bg)',
                    color: 'var(--a-cta-ink)',
                  }}
                >
                  <ArrowUp size={15} weight="bold" />
                  <span>回到顶部，重播 2026</span>
                </button>
              </Magnet>

              <Magnet padding={26} magnetStrength={5} disabled={!motionOK}>
                <Link
                  href="/"
                  className="inline-flex items-center px-4 sm:px-5 py-2.5 sm:py-3 min-h-[42px] sm:min-h-[46px] rounded-full text-xs sm:text-sm font-medium border transition-colors hover:opacity-85"
                  style={{
                    backgroundColor: 'var(--a-surface)',
                    borderColor: 'var(--a-border-strong)',
                    color: 'var(--a-ink)',
                  }}
                >
                  返回 Lemon 博客
                </Link>
              </Magnet>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
