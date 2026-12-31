'use client';

import { ArrowRight, CaretUp, Play } from '@phosphor-icons/react';
import GradientWaves from '@/components/reactbits/GradientWaves';
import LiquidChrome from '@/components/reactbits/LiquidChrome';
import BlurText from '@/components/reactbits/BlurText';
import ShinyText from '@/components/reactbits/ShinyText';
import RotatingText from '@/components/reactbits/RotatingText';
import CircularText from '@/components/reactbits/CircularText';
import DecryptedText from '@/components/reactbits/DecryptedText';
import CountUp from '@/components/reactbits/CountUp';
import Magnet from '@/components/reactbits/Magnet';
import BorderGlow from '@/components/reactbits/BorderGlow';
import TiltedCard from '@/components/reactbits/TiltedCard';
import type { AnnualThemeConfig } from './themes';

interface HeroSectionProps {
  theme: AnnualThemeConfig;
  motionOK: boolean;
  onStartReport: () => void;
  onOpenSummary: () => void;
}

const HERO_LOOP_HIGHLIGHTS = [
  '2026.01.01 — 2026.12.30 · 364 天全勤',
  '774,116 字 · 21.94B AI Tokens 协同',
  '跨越 8 省市 · 翻越 3,817m 橡皮山垭口',
  '4 场现场演出 · 141 天挥汗 101,508 次',
];

export default function HeroSection({
  theme,
  motionOK,
  onStartReport,
  onOpenSummary,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="annual-snap-slide relative isolate lg:min-h-[min(94dvh,880px)] lg:pt-32 lg:pb-24 flex items-center"
    >
      {/* Interactive React Bits GradientWaves hero atmosphere */}
      <div
        className="annual-hero-art"
        aria-hidden="true"
        style={{
          background:
            theme.mode === 'dark'
              ? `radial-gradient(ellipse 75% 65% at 68% 42%, ${theme.waves.waveColor}33, transparent 72%)`
              : `radial-gradient(ellipse 75% 65% at 68% 42%, ${theme.waves.waveColor}40, transparent 72%)`,
        }}
      >
        {motionOK && (
          <GradientWaves
            horizonColor={theme.waves.horizonColor}
            waveColor={theme.waves.waveColor}
            crestColor={theme.waves.crestColor}
            backgroundColor={theme.waves.backgroundColor}
            lightMode={theme.waves.lightMode}
            tilt={52}
            fogDepth={22}
            sheen={theme.mode === 'dark' ? 0.18 : 0.14}
            speed={0.28}
            grain={0.03}
            intro={false}
            mouseInteraction={true}
            swellOnClick={true}
            dpr={1}
            quality="medium"
          />
        )}
      </div>

      <div className="relative z-10 w-[min(1140px,calc(100%-36px))] sm:w-[min(1140px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] gap-8 lg:gap-14 items-center">
          {/* Left column */}
          <div>
            <div
              className="inline-flex items-center gap-2.5 h-8 px-3.5 rounded-full border backdrop-blur-md mb-5 sm:mb-6 max-w-full overflow-hidden"
              style={{
                backgroundColor:
                  theme.mode === 'dark' ? 'rgba(17, 19, 28, 0.72)' : 'rgba(255, 255, 255, 0.75)',
                borderColor: 'var(--a-border-strong)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse"
                style={{ backgroundColor: 'var(--a-accent)' }}
              />
              <RotatingText
                texts={HERO_LOOP_HIGHLIGHTS}
                rotationInterval={3200}
                splitBy="words"
                staggerDuration={0.025}
                effect="slide"
                blur={4}
                mainClassName="font-annual-mono text-[11px] sm:text-[11.5px] whitespace-nowrap"
                style={{ color: 'var(--a-ink-2)' }}
              />
            </div>

            <h1
              className="text-[clamp(2.1rem,4.6vw,3.85rem)] font-bold leading-[1.12] tracking-[-0.03em] mb-4 sm:mb-5 text-balance"
              style={{ color: 'var(--a-ink)' }}
            >
              <BlurText
                text="这一年，你把日子"
                animateBy="letters"
                delay={36}
                stepDuration={0.34}
                trigger="load"
                className="block"
              />
              <span className="inline-flex flex-wrap items-baseline gap-x-2.5 mt-1">
                <span>刻成一张</span>
                <ShinyText
                  text="Liquid"
                  color={theme.cssVars['--a-accent']}
                  shineColor={theme.mode === 'dark' ? '#FFF8E7' : '#FF9680'}
                  speed={4.2}
                  className="font-annual-serif italic font-normal pr-1"
                />
                <span>唱片</span>
              </span>
            </h1>

            <p
              className="text-[14.5px] sm:text-[16.5px] leading-[1.78] max-w-[42ch] mb-6 sm:mb-7"
              style={{ color: 'var(--a-ink-2)' }}
            >
              364 天零断更，77.4 万字沉淀，21.94B AI 算力同行，跨越 8 省市山河与 4 场摇滚现场。二十九岁不必急着写完所有答案，先把走过的路刻进纹路。
            </p>

            <dl
              className="grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-5 py-3.5 sm:py-4 mb-6 sm:mb-8 border-y"
              style={{ borderColor: 'var(--a-border)' }}
            >
              <div>
                <dt className="text-[11px] font-annual-mono" style={{ color: 'var(--a-ink-muted)' }}>
                  全勤记录
                </dt>
                <dd className="font-annual-num text-lg sm:text-xl font-bold mt-0.5" style={{ color: 'var(--a-ink)' }}>
                  364 天
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-annual-mono" style={{ color: 'var(--a-ink-muted)' }}>
                  全年落笔
                </dt>
                <dd className="font-annual-num text-lg sm:text-xl font-bold mt-0.5" style={{ color: 'var(--a-ink)' }}>
                  77.4 万字
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-annual-mono" style={{ color: 'var(--a-ink-muted)' }}>
                  AI 算力
                </dt>
                <dd className="font-annual-num text-lg sm:text-xl font-bold mt-0.5" style={{ color: 'var(--a-accent)' }}>
                  21.94B
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-annual-mono" style={{ color: 'var(--a-ink-muted)' }}>
                  挥汗打卡
                </dt>
                <dd className="font-annual-num text-lg sm:text-xl font-bold mt-0.5" style={{ color: 'var(--a-accent-2)' }}>
                  141 天
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <Magnet padding={36} magnetStrength={4} disabled={!motionOK}>
                <button
                  type="button"
                  onClick={onStartReport}
                  className="inline-flex items-center gap-2.5 sm:gap-3 pl-4 sm:pl-5 pr-2 py-2 min-h-[44px] sm:min-h-[46px] rounded-full text-[13.5px] sm:text-[14.5px] font-semibold cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-[0.97] shadow-lg"
                  style={{
                    backgroundColor: 'var(--a-cta-bg)',
                    color: 'var(--a-cta-ink)',
                  }}
                >
                  <Play size={14} weight="fill" />
                  <span>放上唱针，开启年度报告</span>
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor:
                        theme.mode === 'dark' ? 'rgba(9, 10, 15, 0.14)' : 'rgba(255, 255, 255, 0.18)',
                    }}
                  >
                    <ArrowRight size={14} weight="bold" />
                  </span>
                </button>
              </Magnet>

              <Magnet padding={28} magnetStrength={5} disabled={!motionOK}>
                <button
                  type="button"
                  onClick={onOpenSummary}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] sm:min-h-[46px] rounded-full text-[13.5px] sm:text-[14px] font-medium border cursor-pointer transition-colors hover:opacity-90"
                  style={{
                    color: 'var(--a-ink)',
                    backgroundColor: 'var(--a-surface-subtle)',
                    borderColor: 'var(--a-border)',
                  }}
                >
                  <span>全年速览</span>
                </button>
              </Magnet>
            </div>
          </div>

          {/* Right column: Desktop 3D Tilted LiquidChrome Jewel Sleeve + spinning CircularText + vinyl */}
          <div className="hidden lg:flex relative items-center justify-end group pt-4 pb-2">
            <div
              className="flex items-center justify-center absolute -top-9 -right-5 z-20 rounded-full backdrop-blur-md border shadow-lg"
              style={{
                backgroundColor:
                  theme.mode === 'dark' ? 'rgba(17, 19, 28, 0.78)' : 'rgba(255, 255, 255, 0.84)',
                borderColor: 'var(--a-border-strong)',
              }}
              aria-hidden="true"
            >
              <CircularText
                text="2026 • 364 DAYS • UNBROKEN • LEMON • "
                spinDuration={18}
                onHover="speedUp"
                size={104}
                fontSize={8.5}
                fontWeight={700}
                color={theme.cssVars['--a-ink-2']}
              >
                <span
                  className="font-annual-mono text-[11px] font-bold"
                  style={{ color: 'var(--a-accent)' }}
                >
                  26
                </span>
              </CircularText>
            </div>

            <div
              aria-hidden="true"
              className={`absolute -right-6 top-1/2 -translate-y-1/2 w-[238px] h-[238px] rounded-full transition-transform duration-700 ease-out group-hover:translate-x-6 ${
                motionOK ? 'annual-spin-slow' : ''
              }`}
              style={{
                background:
                  'repeating-radial-gradient(circle at center, #0e1017 0px, #0e1017 2px, #212636 2.6px, #0e1017 4.4px)',
                boxShadow: '0 24px 52px rgba(0, 0, 0, 0.44), inset 0 0 0 1px rgba(255,255,255,0.14)',
              }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 25deg, transparent 0 32deg, rgba(255,255,255,0.16) 50deg, transparent 85deg 210deg, rgba(255,255,255,0.10) 230deg, transparent 270deg)',
                }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78px] h-[78px] rounded-full flex items-center justify-center font-annual-num text-sm font-bold text-white"
                style={{
                  background: `radial-gradient(circle at 35% 30%, ${theme.cssVars['--a-accent']}, #9A2622 80%)`,
                }}
              >
                2026
              </div>
            </div>

            <div className={`relative z-10 w-full max-w-[426px] mr-14 ${motionOK ? 'annual-float' : ''}`}>
              <TiltedCard
                containerWidth="100%"
                containerHeight="396px"
                imageWidth="100%"
                imageHeight="396px"
                rotateAmplitude={9}
                scaleOnHover={1.02}
                glare={0.35}
                glareColor={theme.cssVars['--a-accent']}
                radius={28}
                intro={false}
                showTooltip={false}
                shadow={0.45}
              >
                <BorderGlow
                  glowColor={theme.borderGlow.glowColor}
                  backgroundColor={theme.borderGlow.backgroundColor}
                  colors={theme.borderGlow.colors}
                  borderRadius={28}
                  glowRadius={36}
                  glowIntensity={theme.mode === 'dark' ? 0.9 : 0.65}
                  fillOpacity={theme.mode === 'dark' ? 0.35 : 0.25}
                  animated={motionOK}
                  className="w-full h-full"
                >
                  <div className="relative w-full h-full p-6 flex flex-col justify-between overflow-hidden rounded-[27px]">
                    {motionOK && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 z-0 pointer-events-none"
                        style={{ opacity: theme.mode === 'dark' ? 0.32 : 0.42 }}
                      >
                        <LiquidChrome
                          color={theme.waves.waveColor}
                          speed={0.22}
                          amplitude={0.34}
                          interactive={true}
                          lightMode={theme.mode === 'light'}
                          maxDevicePixelRatio={1}
                        />
                      </div>
                    )}
                    <div className="annual-fluted-ribs z-[1]" aria-hidden="true" />

                    <div
                      className="relative z-10 flex items-center justify-between font-annual-mono text-[11px] tracking-[0.12em]"
                      style={{ color: 'var(--a-ink-2)' }}
                    >
                      <DecryptedText
                        text="LIQUID CHROME · 2026"
                        animateOn="view"
                        sequential={true}
                        speed={35}
                      />
                      <span>
                        {theme.code} · {theme.enName.toUpperCase()}
                      </span>
                    </div>

                    <div
                      className="relative z-10 rounded-[20px] p-5 border backdrop-blur-xl"
                      style={{
                        backgroundColor:
                          theme.mode === 'dark'
                            ? 'rgba(13, 15, 23, 0.80)'
                            : 'rgba(255, 255, 255, 0.84)',
                        borderColor: 'var(--a-border-strong)',
                      }}
                    >
                      <div
                        className="font-annual-mono text-[10.5px] tracking-[0.12em] uppercase mb-1.5"
                        style={{ color: 'var(--a-ink-muted)' }}
                      >
                        Continuous Diary Streak
                      </div>
                      <div className="flex items-end justify-between gap-4">
                        <div className="flex items-baseline">
                          <CountUp
                            to={364}
                            from={0}
                            duration={1.35}
                            trigger="load"
                            className="font-annual-num text-[clamp(3.1rem,5vw,4.1rem)] font-bold leading-none tracking-[-0.04em]"
                            style={{ color: 'var(--a-ink)' }}
                          />
                          <span
                            className="font-annual-num text-xl font-semibold ml-1.5"
                            style={{ color: 'var(--a-accent)' }}
                          >
                            /364
                          </span>
                        </div>
                        <div className="text-right pb-1">
                          <div
                            className="font-annual-serif italic text-2xl leading-none"
                            style={{ color: 'var(--a-ink)' }}
                          >
                            Unbroken.
                          </div>
                          <div className="text-xs mt-1.5" style={{ color: 'var(--a-ink-2)' }}>
                            全年零断更
                          </div>
                        </div>
                      </div>

                      <div
                        className="grid grid-cols-3 gap-3 mt-4 pt-3.5 border-t"
                        style={{ borderColor: 'var(--a-border)' }}
                      >
                        <div>
                          <div className="font-annual-num text-base font-bold" style={{ color: 'var(--a-ink)' }}>
                            101,508
                          </div>
                          <div className="text-[11px] mt-0.5" style={{ color: 'var(--a-ink-muted)' }}>
                            挥汗动作
                          </div>
                        </div>
                        <div>
                          <div className="font-annual-num text-base font-bold" style={{ color: 'var(--a-accent)' }}>
                            21.94B
                          </div>
                          <div className="text-[11px] mt-0.5" style={{ color: 'var(--a-ink-muted)' }}>
                            AI Tokens
                          </div>
                        </div>
                        <div>
                          <div className="font-annual-num text-base font-bold" style={{ color: 'var(--a-accent-2)' }}>
                            3,817 m
                          </div>
                          <div className="text-[11px] mt-0.5" style={{ color: 'var(--a-ink-muted)' }}>
                            最高海拔
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      className="relative z-10 flex items-center justify-between font-annual-mono text-[10.5px]"
                      style={{ color: 'var(--a-ink-2)' }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {theme.swatches.slice(1).map((c) => (
                          <i
                            key={c}
                            className="w-2.5 h-2.5 rounded-full inline-block"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </span>
                      <DecryptedText text="CAT. NO. 2026-364" animateOn="view" sequential={true} speed={40} />
                    </div>
                  </div>
                </BorderGlow>
              </TiltedCard>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile swipe-up story cue */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-0.5 font-annual-mono text-[10.5px] annual-swipe-cue"
        style={{ color: 'var(--a-ink-muted)' }}
      >
        <CaretUp size={13} weight="bold" />
        <span>上滑开启 2026</span>
      </div>
    </section>
  );
}
