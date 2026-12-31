'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretUp } from '@phosphor-icons/react';
import SloshGauge from '@/components/reactbits/SloshGauge';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import DecryptedText from '@/components/reactbits/DecryptedText';
import CountUp from '@/components/reactbits/CountUp';
import RevealBlock from './RevealBlock';
import { EXERCISE_BREAKDOWN, MONTHS, WORKOUT_STAGES } from './data';
import type { AnnualThemeConfig } from './themes';

interface WorkoutSectionProps {
  theme: AnnualThemeConfig;
}

const SVG_W = 720;
const SVG_H = 224;
const PAD_L = 44;
const PAD_R = 18;
const PAD_T = 28;
const PAD_B = 34;
const INNER_W = SVG_W - PAD_L - PAD_R;
const INNER_H = SVG_H - PAD_T - PAD_B;
const MAX_REPS = 29000;
const MAX_EX_DAYS = 28;

const px = (i: number) => PAD_L + (INNER_W * i) / 11;
const py = (v: number) => PAD_T + INNER_H * (1 - v / MAX_REPS);

const CURVE_PTS = MONTHS.map((d, i) => ({ x: px(i), y: py(d.reps), d, i }));
const CURVE_PATH = CURVE_PTS.reduce((acc, pt, idx) => {
  if (idx === 0) return `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
  const prev = CURVE_PTS[idx - 1];
  const cx = (prev.x + pt.x) / 2;
  return `${acc} C ${cx.toFixed(1)} ${prev.y.toFixed(1)}, ${cx.toFixed(1)} ${pt.y.toFixed(1)}, ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
}, '');
const AREA_PATH = `${CURVE_PATH} L ${CURVE_PTS[11].x.toFixed(1)} ${(SVG_H - PAD_B).toFixed(1)} L ${CURVE_PTS[0].x.toFixed(1)} ${(SVG_H - PAD_B).toFixed(1)} Z`;

export default function WorkoutSection({ theme }: WorkoutSectionProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const [activeMonthIdx, setActiveMonthIdx] = useState(5);
  const stage = WORKOUT_STAGES[stageIdx];
  const activeMonth = MONTHS[activeMonthIdx];

  const handleCardCycle = (e: React.MouseEvent<HTMLDivElement>) => {
    // Allow dragging the interactive liquid inside SloshGauge without accidentally cycling
    if ((e.target as HTMLElement).closest('[data-slosh-zone="true"], button')) return;
    setStageIdx((prev) => (prev + 1) % WORKOUT_STAGES.length);
  };

  return (
    <section id="health" className="annual-snap-slide relative z-10 lg:py-28">
      <div className="w-[min(1140px,calc(100%-36px))] sm:w-[min(1140px,calc(100%-48px))] mx-auto pr-3 lg:pr-0">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 mb-4 sm:mb-8 lg:mb-10">
          <div className="max-w-xl">
            <div
              className="inline-flex items-center gap-2 font-annual-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase mb-1.5 sm:mb-3"
              style={{ color: 'var(--a-ink-muted)' }}
            >
              <span className="w-4 h-[1.5px] rounded-full" style={{ backgroundColor: 'var(--a-accent-2)' }} />
              <DecryptedText text="03 · 挥汗律动 · SLOSH GAUGE" animateOn="view" sequential={true} speed={30} />
            </div>
            <h2
              className="text-[clamp(1.45rem,3.2vw,2.6rem)] font-bold leading-[1.16] tracking-[-0.03em]"
              style={{ color: 'var(--a-ink)' }}
            >
              141 天，
              <span className="font-annual-serif italic font-normal" style={{ color: 'var(--a-accent-2)' }}>
                101,508
              </span>{' '}
              次挥汗律动
            </h2>
          </div>

          <div className="hidden sm:flex flex-wrap gap-2">
            <span
              className="px-3 py-1 rounded-full font-annual-mono text-xs border"
              style={{
                backgroundColor: 'var(--a-surface)',
                borderColor: 'var(--a-border)',
                color: 'var(--a-ink-2)',
              }}
            >
              <strong style={{ color: 'var(--a-ink)' }}>141 天</strong> 锻炼打卡
            </span>
            <span
              className="px-3 py-1 rounded-full font-annual-mono text-xs border"
              style={{
                backgroundColor: 'var(--a-surface)',
                borderColor: 'var(--a-border)',
                color: 'var(--a-ink-2)',
              }}
            >
              <strong style={{ color: 'var(--a-accent-2)' }}>52.4 km</strong> 跑步 + 骑行
            </span>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.08}>
          <div className="grid grid-cols-1 lg:grid-cols-[356px_minmax(0,1fr)] gap-3 sm:gap-5 items-stretch">
            {/* Left: Click-the-Card directly to cycle 4 workout nodes (no dedicated bottom button) */}
            <SpotlightCard
              theme={theme.spotlight.theme}
              spotlightColor={stage.alert ? theme.gauge.alertLiquidColor : theme.gauge.liquidColor}
              intensity={theme.spotlight.intensity}
              borderGlow={0.65}
              onClick={handleCardCycle}
              role="button"
              tabIndex={0}
              aria-label={`点击切换运动节点，当前为 ${stage.header}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setStageIdx((prev) => (prev + 1) % WORKOUT_STAGES.length);
                }
              }}
              className="annual-spotlight !p-4 sm:!p-6 !rounded-[22px] flex flex-col justify-between gap-3 sm:gap-5 cursor-pointer select-none transition-transform duration-200 active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[13.5px] sm:text-sm font-bold truncate" style={{ color: 'var(--a-ink)' }}>
                    {stage.header}
                  </div>
                  <div className="text-[11.5px] sm:text-xs mt-0.5 truncate" style={{ color: 'var(--a-ink-2)' }}>
                    {stage.sub}
                  </div>
                </div>
                <span
                  className="font-annual-mono text-[10px] sm:text-[10.5px] font-semibold px-2.5 py-0.5 sm:py-1 rounded-full shrink-0 border"
                  style={{
                    backgroundColor: 'var(--a-surface-subtle)',
                    borderColor: 'var(--a-border)',
                    color: stage.alert ? 'var(--a-accent)' : 'var(--a-accent-2)',
                  }}
                >
                  {stage.badge}
                </span>
              </div>

              <div className="flex items-center justify-between gap-5 sm:gap-6 py-0.5">
                <div data-slosh-zone="true" className="shrink-0">
                  <SloshGauge
                    value={stage.gaugePercent}
                    interactive={true}
                    showValue={false}
                    liquidColor={stage.alert ? theme.gauge.alertLiquidColor : theme.gauge.liquidColor}
                    glassColor={theme.gauge.glassColor}
                    width={92}
                    height={146}
                    radius={22}
                    ticks={5}
                    unit="%"
                    ariaLabel={`${stage.header} 运动强度液位`}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={stage.id}
                      initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div
                        className="font-annual-num text-[2.5rem] sm:text-[3.3rem] font-bold leading-none tracking-[-0.04em]"
                        style={{ color: stage.alert ? 'var(--a-accent)' : 'var(--a-accent-2)' }}
                      >
                        {stage.val}
                      </div>
                      <div
                        className="text-xs sm:text-[13.5px] leading-relaxed mt-2 text-balance"
                        style={{ color: 'var(--a-ink-2)' }}
                      >
                        {stage.unit}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Clean click-hint + minimal dots footer (replaces heavy bottom button) */}
              <div
                className="flex items-center justify-between pt-2.5 border-t"
                style={{ borderColor: 'var(--a-border)' }}
              >
                <span className="font-annual-mono text-[10.5px]" style={{ color: 'var(--a-ink-muted)' }}>
                  轻点卡片切换 · 0{stageIdx + 1} / 0{WORKOUT_STAGES.length}
                </span>
                <div className="flex items-center gap-1.5">
                  {WORKOUT_STAGES.map((st, idx) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setStageIdx(idx);
                      }}
                      aria-label={`查看 ${st.label}`}
                      className="h-1.5 rounded-full transition-all cursor-pointer"
                      style={{
                        width: idx === stageIdx ? '20px' : '6px',
                        backgroundColor:
                          idx === stageIdx ? 'var(--a-accent-2)' : 'var(--a-dot-off)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* Right: Animated SVG 12-month motion curve */}
            <SpotlightCard
              theme={theme.spotlight.theme}
              spotlightColor={theme.cssVars['--a-accent-2']}
              intensity={theme.spotlight.intensity * 0.8}
              borderGlow={0.5}
              className="annual-spotlight !p-4 sm:!p-6 !rounded-[22px] flex flex-col justify-between gap-3 sm:gap-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="text-[13.5px] sm:text-[15px] font-bold" style={{ color: 'var(--a-ink)' }}>
                    12 个月挥汗律动曲线
                  </div>
                  <div className="hidden sm:block text-xs mt-1" style={{ color: 'var(--a-ink-2)' }}>
                    5 月重启每日打卡，连续 8 个月未停摆 ·{' '}
                    <strong style={{ color: 'var(--a-ink)' }}>6 月单月 26,440 次触顶</strong>
                  </div>
                </div>
                <span
                  className="font-annual-mono text-[10.5px] sm:text-[11.5px] px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border"
                  style={{
                    backgroundColor: 'var(--a-surface-subtle)',
                    borderColor: 'var(--a-border)',
                    color: 'var(--a-accent-2)',
                  }}
                >
                  {activeMonth.ex > 0
                    ? `${activeMonth.name} · ${activeMonth.ex} 天 · ${activeMonth.reps.toLocaleString('zh-CN')} 次`
                    : `${activeMonth.name} · 蓄力期`}
                </span>
              </div>

              <div className="w-full">
                <svg
                  viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                  className="w-full h-auto block"
                  role="img"
                  aria-label="2026 年 12 个月运动动作次数折线图"
                >
                  <defs>
                    <linearGradient id="annualWorkoutArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--a-accent-2)" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="var(--a-accent-2)" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {[8000, 16000, 24000].map((v) => {
                    const y = py(v);
                    return (
                      <g key={v}>
                        <line
                          x1={PAD_L}
                          y1={y}
                          x2={SVG_W - PAD_R}
                          y2={y}
                          stroke="var(--a-border)"
                          strokeWidth={1}
                        />
                        <text
                          x={PAD_L - 8}
                          y={y + 4}
                          textAnchor="end"
                          fontSize={10.5}
                          fill="var(--a-ink-muted)"
                          fontFamily="monospace"
                        >
                          {v / 1000}k
                        </text>
                      </g>
                    );
                  })}

                  {MONTHS.map((d, i) => {
                    const bh = d.ex ? Math.max(8, (d.ex / MAX_EX_DAYS) * (INNER_H * 0.48)) : 0;
                    if (!bh) return null;
                    return (
                      <motion.rect
                        key={d.m}
                        x={px(i) - 9}
                        width={18}
                        rx={6}
                        fill="var(--a-accent-2)"
                        initial={{ y: SVG_H - PAD_B, height: 0, opacity: 0 }}
                        whileInView={{
                          y: SVG_H - PAD_B - bh,
                          height: bh,
                          opacity: i === activeMonthIdx ? 0.42 : 0.18,
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      />
                    );
                  })}

                  <line
                    x1={PAD_L}
                    y1={py(10000)}
                    x2={SVG_W - PAD_R}
                    y2={py(10000)}
                    stroke="var(--a-accent-2)"
                    strokeWidth={1.2}
                    strokeDasharray="4 4"
                    opacity={0.75}
                  />
                  <text
                    x={SVG_W - PAD_R}
                    y={py(10000) - 6}
                    textAnchor="end"
                    fontSize={10.5}
                    fill="var(--a-accent-2)"
                    fontFamily="monospace"
                  >
                    月破万次 10k
                  </text>

                  <motion.path
                    d={AREA_PATH}
                    fill="url(#annualWorkoutArea)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, delay: 0.2 }}
                  />
                  <motion.path
                    d={CURVE_PATH}
                    fill="none"
                    stroke="var(--a-ink)"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                  />

                  {CURVE_PTS.map(({ x, y, d, i }) => {
                    const isActive = i === activeMonthIdx;
                    const col =
                      i === 5
                        ? 'var(--a-accent)'
                        : i === 4 || i === 8
                          ? 'var(--a-accent-2)'
                          : d.reps > 0
                            ? 'var(--a-ink)'
                            : 'var(--a-ink-muted)';
                    const lbl = d.reps > 0 ? `${(d.reps / 1000).toFixed(1)}k` : '—';
                    return (
                      <g
                        key={d.m}
                        tabIndex={0}
                        role="button"
                        aria-label={`${d.name} 锻炼 ${d.ex} 天 ${d.reps} 次`}
                        className="cursor-pointer outline-none"
                        onMouseEnter={() => setActiveMonthIdx(i)}
                        onClick={() => setActiveMonthIdx(i)}
                        onFocus={() => setActiveMonthIdx(i)}
                      >
                        <rect x={x - 24} y={PAD_T} width={48} height={SVG_H - PAD_T} fill="transparent" />
                        <circle
                          cx={x}
                          cy={y}
                          r={isActive ? 6.5 : i === 5 ? 5.5 : 4}
                          fill={col}
                          stroke="var(--a-surface)"
                          strokeWidth={2.2}
                        />
                        <text
                          x={x}
                          y={y - 11}
                          textAnchor="middle"
                          fontSize={10.5}
                          fontWeight={isActive || i === 5 ? 700 : 500}
                          fill={col}
                          fontFamily="monospace"
                        >
                          {lbl}
                        </text>
                        <text
                          x={x}
                          y={SVG_H - 10}
                          textAnchor="middle"
                          fontSize={10.5}
                          fill={isActive ? 'var(--a-ink)' : 'var(--a-ink-muted)'}
                          fontWeight={isActive ? 700 : 500}
                          fontFamily="monospace"
                        >
                          {d.m}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
                {EXERCISE_BREAKDOWN.map((ex) => (
                  <div
                    key={ex.label}
                    className="rounded-xl sm:rounded-2xl px-2 py-2 sm:px-3.5 sm:py-3 border text-center sm:text-left"
                    style={{
                      backgroundColor: 'var(--a-surface-subtle)',
                      borderColor: 'var(--a-border)',
                    }}
                  >
                    <div
                      className="font-annual-num text-sm sm:text-xl font-bold"
                      style={{ color: 'var(--a-ink)' }}
                    >
                      <CountUp
                        to={ex.to}
                        decimals={ex.decimals}
                        separator=","
                        suffix={ex.suffix}
                        duration={1.1}
                        trigger="view"
                      />
                    </div>
                    <div className="text-[10px] sm:text-[11.5px] mt-0.5 truncate" style={{ color: 'var(--a-ink-muted)' }}>
                      {ex.label}
                    </div>
                  </div>
                ))}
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
