'use client';

import { useState } from 'react';
import { Envelope, ArrowUpRight } from '@phosphor-icons/react';
import TrueFocus from '@/components/reactbits/TrueFocus';
import Magnet from '@/components/reactbits/Magnet';
import AtlasCard from './AtlasCard';
import AtlasStarButton from './AtlasStarButton';
import { useIsDarkTheme } from '@/lib/use-theme';
import { useMotionOK } from './useMotionOK';

const PILLARS = [
  { word: '系统', note: '7+ 年 Java 后端与分布式架构实战，关注高可用、压测调优与国产化平滑迁移。' },
  { word: '工程', note: '偏爱把复杂流程做成顺手的小工具，从 Rust 扫描客户端到零停机 CI/CD。' },
  { word: '影像', note: '背着索尼 a6700 与适马 56mm，在青甘高原与城市夜色里定格真实的光影。' },
  { word: '手记', note: '365 天连续记录，把刚弄明白的故障排查、技术洞见和生活片段沉淀下来。' },
];

const TECH_STACK = [
  'Java', 'Spring Boot', 'Spring Cloud',
  'MyBatis', 'MySQL', 'Redis',
  'Docker', 'RabbitMQ', 'Python',
  'Rust', 'Linux', 'Git',
];

const WORK_EXPERIENCE = [
  {
    period: '2025 — Present',
    company: 'Bogu Technology',
    role: 'Backend Development Engineer',
    detail: '主导大型政企招生与智慧考试平台高可用架构、国产化数据库迁移与 AI 判卷链路落地。',
  },
  {
    period: '2024 — 2025',
    company: 'Huaxun',
    role: 'Backend Development Engineer',
    detail: '负责核心业务微服务研发、接口性能优化与多环境发布治理。',
  },
  {
    period: '2020 — 2024',
    company: 'UCAS',
    role: 'Software Engineer',
    detail: '深耕企业级应用研发与分布式系统稳定性建设。',
  },
  {
    period: '2018 — 2020',
    company: 'Art1001',
    role: 'Junior Developer',
    detail: '开启全栈与后端工程实践之路，打下扎实的业务建模基础。',
  },
];

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/lengmodkx' },
  { name: 'Twitter', href: 'https://twitter.com/DKX_LM' },
  { name: 'Telegram', href: 'https://t.me/lemon2Judy' },
];

export default function AboutInteractive() {
  const isDark = useIsDarkTheme();
  const motionOK = useMotionOK();
  const [focusIdx, setFocusIdx] = useState(0);

  return (
    <div className="space-y-14">
      {/* Intro + Interactive TrueFocus Pillars */}
      <section className="space-y-6">
        <div className="space-y-4 text-[15px] text-muted-foreground leading-relaxed">
          <p>
            Hi, I&apos;m <span className="text-foreground font-medium">lemon</span>, a Java backend developer from Hohhot, China.
            I have been building enterprise applications and distributed systems for over 7 years.
          </p>
          <p>
            工作时把复杂系统拆开看，闲暇时带着相机去山海之间走一走。这里是我安放技术排查、开源实验与生活切片的数字书房。
          </p>
        </div>

        <AtlasCard className="!p-6 sm:!p-7">
          <div className="text-center">
            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-muted-foreground mb-4">
              Core Coordinates · 悬停或点击定焦
            </div>
            <TrueFocus
              sentence={PILLARS.map((p) => p.word).join(' ')}
              manualMode={true}
              blurAmount={3.5}
              borderColor={isDark ? '#d8bf9d' : '#8a5b30'}
              glowColor={isDark ? 'rgba(216, 191, 157, 0.45)' : 'rgba(138, 91, 48, 0.35)'}
              animationDuration={0.35}
              onActiveChange={(idx) => setFocusIdx(idx)}
              wordClassName="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
            />
            <p className="mt-5 text-sm text-muted-foreground max-w-md mx-auto min-h-[2.8rem] leading-relaxed">
              {PILLARS[focusIdx]?.note}
            </p>
          </div>
        </AtlasCard>
      </section>

      {/* Work Experience */}
      <section>
        <h2 className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground mb-5 flex items-center gap-2.5">
          <span className="w-4 h-px bg-accent" aria-hidden="true" />
          <span>Work Experience</span>
        </h2>
        <div className="border-l border-border pl-6 space-y-4">
          {WORK_EXPERIENCE.map((exp) => (
            <div key={exp.company} className="relative">
              <span
                className="absolute -left-[29px] top-6 w-2 h-2 rounded-full bg-accent ring-4 ring-background"
                aria-hidden="true"
              />
              <AtlasCard className="!p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-foreground">{exp.company}</h3>
                  <span className="font-mono text-xs text-accent">{exp.period}</span>
                </div>
                <div className="text-xs font-mono text-muted-foreground mb-2">{exp.role}</div>
                <p className="text-sm text-muted-foreground leading-relaxed">{exp.detail}</p>
              </AtlasCard>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section>
        <h2 className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground mb-5 flex items-center gap-2.5">
          <span className="w-4 h-px bg-accent" aria-hidden="true" />
          <span>Tech Stack</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 rounded-full bg-card text-muted-foreground hover:text-foreground hover:border-accent/60 text-xs font-mono border border-border transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground mb-5 flex items-center gap-2.5">
          <span className="w-4 h-px bg-accent" aria-hidden="true" />
          <span>Contact</span>
        </h2>
        <div className="flex flex-wrap items-center gap-5">
          <AtlasStarButton href="mailto:lengmodkx@gmail.com">
            <Envelope size={16} weight="regular" />
            <span>lengmodkx@gmail.com</span>
          </AtlasStarButton>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((link) => (
              <Magnet key={link.name} padding={20} magnetStrength={4} disabled={!motionOK}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-accent transition-colors py-1"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight size={13} weight="bold" />
                </a>
              </Magnet>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
