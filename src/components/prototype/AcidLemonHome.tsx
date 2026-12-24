'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  EnvelopeSimple,
  GithubLogo,
  MapPin,
  Sparkle,
} from '@phosphor-icons/react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import LemonOrb from './LemonOrb';

export type PrototypePost = {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
};

type PostArt =
  | { kind: 'photo'; src: string; alt: string; meta: string }
  | { kind: 'type'; word: string; tone: 'acid' | 'paper' | 'ink' | 'ember'; meta: string };

const EASE = [0.16, 1, 0.3, 1] as const;
const HERO_WORD = 'LEMON';

const MARQUEE_ITEMS = [
  'Java backend',
  'Distributed systems',
  'Clean interfaces',
  'Long walks',
  'Slow travel',
  'Good coffee',
  'Write it down',
  'Stay curious',
];

const POST_ARTS: Record<string, PostArt> = {
  '2026-07-02-ruoyi-cloud-plus-duo-kai-fa-zhe-huan-jing-xia-dubbo-tag-lu-you-cai-keng-ji-lu': {
    kind: 'type',
    word: 'TAG',
    tone: 'acid',
    meta: 'DUBBO / NACOS / ROUTING',
  },
  '2026-shang-ban-nian-hui-gu': {
    kind: 'photo',
    src: '/prototype/travel/xining.jpg',
    alt: '西宁阳光下成片的经幡',
    meta: '2026 H1 / PHOTO JOURNAL',
  },
  '2026-04-26-minio-wen-jian-shang-chuan-chao-shi-pai-cha-yu-you-hua-shi-lu': {
    kind: 'type',
    word: 'MINIO',
    tone: 'paper',
    meta: 'UPLOAD / NGINX / TIMEOUT',
  },
  '2026-04-24-xian-shang-gateway-tu-fa-oom-unable-to-create-native-thread-pai-cha-yu-jie-jue-shi-lu': {
    kind: 'type',
    word: 'OOM',
    tone: 'ink',
    meta: 'JVM / GATEWAY / THREADS',
  },
  '2026-03-15-rustfs-bu-shu-zhi-nan': {
    kind: 'type',
    word: 'RUSTFS',
    tone: 'ember',
    meta: 'STORAGE / NGINX / SSL',
  },
  '2025-07-21-sony-a6700-guide': {
    kind: 'photo',
    src: '/prototype/travel/chaka.jpg',
    alt: '茶卡盐湖旁的西北大环线路牌与蓝天',
    meta: 'PHOTOGRAPHY / FIELD GUIDE',
  },
};

const TRAVEL_SHOTS = [
  {
    src: '/prototype/travel/qilian.jpg',
    city: '祁连',
    en: 'QILIAN',
    date: '2026.10.04',
    caption: '草原上，风把时间吹慢。',
    alt: '祁连草原上吃草的牦牛群和远处的山',
  },
  {
    src: '/prototype/travel/dachaidan.jpg',
    city: '大柴旦',
    en: 'DACHAIDAN',
    date: '2026.10.06',
    caption: '公路尽头，是一整个绿色的下午。',
    alt: '大柴旦一条被绿树包围的笔直公路',
  },
  {
    src: '/prototype/travel/lanzhou.jpg',
    city: '兰州',
    en: 'LANZHOU',
    date: '2026.10.02',
    caption: '为一口热汤，停下来。',
    alt: '兰州餐桌上热气腾腾的西北菜',
  },
  {
    src: '/prototype/travel/menyuan.jpg',
    city: '门源',
    en: 'MENYUAN',
    date: '2026.10.03',
    caption: '在西北的风里，留下自己。',
    alt: '门源旅途中的一张人物留影',
  },
];

function formatDate(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return [
    parsed.getUTCFullYear(),
    String(parsed.getUTCMonth() + 1).padStart(2, '0'),
    String(parsed.getUTCDate()).padStart(2, '0'),
  ].join('.');
}

function shortTag(tag: string) {
  return tag.split('/').filter(Boolean).pop() ?? tag;
}

function artForPost(post: PrototypePost, index: number): PostArt {
  const exact = POST_ARTS[post.slug];
  if (exact) return exact;
  const tones: Exclude<PostArt, { kind: 'photo' }>['tone'][] = ['acid', 'paper', 'ink', 'ember'];
  return {
    kind: 'type',
    word: post.slug.slice(0, 5).toUpperCase(),
    tone: tones[index % tones.length],
    meta: post.tags.slice(0, 3).map(shortTag).join(' / ').toUpperCase(),
  };
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function TiltProject({
  href,
  className,
  label,
  children,
}: {
  href: string;
  className: string;
  label: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22, mass: 0.45 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22, mass: 0.45 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(520px circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.16), transparent 46%)`;

  const handleMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    rawRotateX.set((0.5 - y) * 5.5);
    rawRotateY.set((x - 0.5) * 6.5);
    glowX.set(x * 100);
    glowY.set(y * 100);
  };

  const resetTilt = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      style={
        reduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 1100, transformStyle: 'preserve-3d' }
      }
    >
      <motion.span className="lp-project-glow" style={{ background: glow }} aria-hidden="true" />
      {children}
    </motion.a>
  );
}

export default function AcidLemonHome({ posts }: { posts: PrototypePost[] }) {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [activePreview, setActivePreview] = useState<number | null>(null);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.5 });
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const wordY = useTransform(heroProgress, [0, 1], ['0%', '-24%']);
  const wordOpacity = useTransform(heroProgress, [0, 0.82], [1, 0]);
  const spotX = useMotionValue(68);
  const spotY = useMotionValue(38);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${spotX}% ${spotY}%, rgba(255, 93, 46, 0.11), transparent 68%)`;

  const previewX = useMotionValue(0);
  const previewY = useMotionValue(0);
  const smoothX = useSpring(previewX, { stiffness: 280, damping: 30, mass: 0.55 });
  const smoothY = useSpring(previewY, { stiffness: 280, damping: 30, mass: 0.55 });

  const movePreview = (event: ReactPointerEvent) => {
    if (event.pointerType !== 'mouse' || typeof window === 'undefined') return;
    const onRightEdge = event.clientX > window.innerWidth - 372;
    previewX.set(onRightEdge ? event.clientX - 344 : event.clientX + 26);
    previewY.set(Math.min(Math.max(event.clientY - 118, 16), window.innerHeight - 268));
  };

  const handleHeroPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    spotX.set(((event.clientX - rect.left) / rect.width) * 100);
    spotY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const scrollStrip = (direction: 1 | -1) => {
    const node = stripRef.current;
    if (!node) return;
    node.scrollBy({
      left: direction * Math.max(360, node.clientWidth) * 0.62,
      behavior: 'smooth',
    });
  };

  return (
    <div className="lp-root">
      <motion.div
        className="lp-progress"
        style={{ scaleX: reduceMotion ? 1 : progressScale }}
        aria-hidden="true"
      />
      <div className="lp-noise" aria-hidden="true" />

      <header className="lp-nav">
        <div className="lp-nav-inner">
          <a href="#top" className="lp-brand" aria-label="Lemon, back to top">
            <span className="lp-brand-mark">L</span>
            <span className="lp-brand-name">lemon</span>
            <span className="lp-brand-meta">/ digital garden</span>
          </a>

          <nav className="lp-nav-links" aria-label="Prototype sections">
            <a href="#journal">Journal</a>
            <a href="#work">Work</a>
            <a href="#travel">Travel</a>
            <a href="#about">About</a>
          </nav>

          <a
            className="lp-nav-github"
            href="https://github.com/lengmodkx"
            target="_blank"
            rel="noreferrer"
          >
            <GithubLogo size={16} weight="fill" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="top" className="lp-main">
        <section
          ref={heroRef}
          className="lp-hero"
          onPointerMove={handleHeroPointerMove}
          aria-labelledby="lp-hero-title"
        >
          <motion.div
            className="lp-hero-spotlight"
            style={{ background: spotlight }}
            aria-hidden="true"
          />
          <div className="lp-hero-gridlines" aria-hidden="true" />
          <div className="lp-orb-wrap" aria-hidden="true">
            <LemonOrb />
          </div>

          <div className="lp-hero-inner">
            <div className="lp-hero-top">
              <p className="lp-mono-label">
                <span className="lp-status-dot" />
                Java backend developer / Hohhot
              </p>
              <p className="lp-hero-edition">Portfolio / Field notes / 2026</p>
            </div>

            <motion.h1
              id="lp-hero-title"
              className="lp-word"
              aria-label={HERO_WORD}
              style={reduceMotion ? undefined : { y: wordY, opacity: wordOpacity }}
            >
              {HERO_WORD.split('').map((letter, index) => (
                <span className="lp-letter-mask" aria-hidden="true" key={`${letter}-${index}`}>
                  <motion.span
                    className={`lp-letter${index === HERO_WORD.length - 1 ? ' lp-letter--outline' : ''}`}
                    initial={reduceMotion ? false : { y: '112%', rotate: index % 2 === 0 ? -4 : 4 }}
                    animate={{ y: '0%', rotate: 0 }}
                    transition={{
                      duration: 1.05,
                      delay: 0.12 + index * 0.075,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <span className="lp-letter-inner">{letter}</span>
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <div className="lp-hero-bottom">
              <p className="lp-hero-lead">
                写可靠的系统，也收集不按计划发生的灵感。
                <span>Notes on code, systems, and a life in motion.</span>
              </p>
              <div className="lp-hero-actions">
                <a className="lp-btn lp-btn--acid" href="#journal">
                  Read the journal
                  <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                </a>
                <a className="lp-btn lp-btn--ghost" href="#work">
                  See selected work
                  <ArrowDown size={16} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="lp-marquee" aria-hidden="true">
          <div className="lp-marquee-track">
            {[0, 1].map((copy) => (
              <div className="lp-marquee-group" key={copy}>
                {MARQUEE_ITEMS.map((item) => (
                  <span className="lp-marquee-item" key={`${copy}-${item}`}>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="journal" className="lp-section lp-journal">
          <div className="lp-inner">
            <Reveal className="lp-section-head">
              <p className="lp-kicker">
                <Sparkle size={14} weight="fill" aria-hidden="true" />
                Field notes
                <span>{String(posts.length).padStart(2, '0')} entries</span>
              </p>
              <h2 className="lp-section-title">
                Deep work,
                <br />
                written <span className="lp-italic-accent">slowly.</span>
              </h2>
              <div className="lp-section-subrow">
                <p>
                  关于 Java、分布式系统、线上故障，
                  <br />
                  以及偶尔离开屏幕后的远行。
                </p>
                <Link href="/blog" className="lp-textlink">
                  All writing
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div
              className="lp-postlist"
              onPointerMove={movePreview}
              onPointerLeave={() => setActivePreview(null)}
            >
              {posts.map((post, index) => (
                <Reveal key={post.slug} delay={index * 0.035}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="lp-post-row"
                    onPointerEnter={(event) => {
                      if (event.pointerType === 'mouse') {
                        setActivePreview(index);
                        movePreview(event);
                      }
                    }}
                  >
                    <span className="lp-post-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="lp-post-meta">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span className="lp-post-tags">
                        {post.tags.slice(0, 2).map(shortTag).join(' / ')}
                      </span>
                    </span>
                    <span className="lp-post-title">{post.title}</span>
                    <span className="lp-post-arrow" aria-hidden="true">
                      <ArrowUpRight size={23} weight="bold" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {activePreview !== null && posts[activePreview] && (
              <motion.div
                className="lp-preview"
                style={{ x: smoothX, y: smoothY }}
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.22, ease: EASE }}
                aria-hidden="true"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={posts[activePreview].slug}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <PostPreview post={posts[activePreview]} index={activePreview} />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <section id="work" className="lp-section lp-work">
          <div className="lp-inner">
            <Reveal className="lp-section-head lp-section-head--work">
              <p className="lp-kicker">Selected work / Open source</p>
              <h2 className="lp-section-title">
                Built with care.
                <br />
                <span className="lp-outline-text">Shipped for real.</span>
              </h2>
              <p className="lp-section-copy">
                从答题卡扫描客户端到 OMR 识别服务，再到你正在看的这个博客。
                <br />
                喜欢把复杂的东西，做成顺手的小工具。
              </p>
            </Reveal>

            <div className="lp-projects">
              <Reveal className="lp-project-cell lp-project-cell--examscan">
                <TiltProject
                  href="https://github.com/lengmodkx/ExamScan"
                  className="lp-project lp-project--examscan"
                  label="ExamScan on GitHub"
                >
                  <div className="lp-project-top">
                    <span className="lp-project-kind">Desktop tool / Rust</span>
                    <span className="lp-project-arrow">
                      <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="lp-scan-visual" aria-hidden="true">
                    <div className="lp-scan-sheet">
                      <div className="lp-scan-sheet-title">
                        <span>EXAMSCAN</span>
                        <span>A3 / 300 DPI</span>
                      </div>
                      <div className="lp-scan-bubbles">
                        {Array.from({ length: 70 }).map((_, index) => (
                          <span
                            key={index}
                            className={
                              index % 11 === 2 || index % 17 === 7 || index % 23 === 13
                                ? 'lp-scan-bubble is-filled'
                                : 'lp-scan-bubble'
                            }
                          />
                        ))}
                      </div>
                      <div className="lp-scan-sheet-foot">
                        <span>307110046-A.jpg</span>
                        <span>████</span>
                      </div>
                    </div>
                    <span className="lp-scan-beam" />
                  </div>

                  <div className="lp-project-copy">
                    <h3>
                      EXAM
                      <br />
                      SCAN
                    </h3>
                    <p>
                      面向高速扫描仪的原生桌面客户端。
                      <br />
                      边扫边传，按考号命名，本地留档。
                    </p>
                    <div className="lp-project-tags">
                      <span>WinRT</span>
                      <span>A3 duplex</span>
                      <span>Local backup</span>
                    </div>
                  </div>
                </TiltProject>
              </Reveal>

              <Reveal className="lp-project-cell lp-project-cell--omr" delay={0.08}>
                <TiltProject
                  href="https://github.com/lengmodkx/omr-service-streamlit"
                  className="lp-project lp-project--omr"
                  label="OMR Service on GitHub"
                >
                  <div className="lp-project-top">
                    <span className="lp-project-kind">Recognition engine / Python</span>
                    <span className="lp-project-arrow">
                      <ArrowUpRight size={19} weight="bold" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="lp-bubble-field" aria-hidden="true">
                    {Array.from({ length: 42 }).map((_, index) => (
                      <span
                        key={index}
                        className={index % 9 === 4 || index % 13 === 8 ? 'is-lit' : ''}
                        style={{ '--bubble-i': index } as CSSProperties}
                      />
                    ))}
                  </div>
                  <div className="lp-project-copy lp-project-copy--compact">
                    <h3>
                      OMR<span>/</span>SERVICE
                    </h3>
                    <p>答题卡客观题识别 / Python · Streamlit · OpenCV</p>
                  </div>
                </TiltProject>
              </Reveal>

              <Reveal className="lp-project-cell lp-project-cell--blog" delay={0.14}>
                <TiltProject
                  href="https://github.com/lengmodkx/lemonBlog"
                  className="lp-project lp-project--blog"
                  label="lemonBlog on GitHub"
                >
                  <div className="lp-project-top lp-project-top--ink">
                    <span className="lp-project-kind">Personal lab / Next.js</span>
                    <span className="lp-project-arrow lp-project-arrow--ink">
                      <ArrowUpRight size={19} weight="bold" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="lp-blog-visual" aria-hidden="true">
                    <span>lemon</span>
                    <sup>®</sup>
                  </div>
                  <div className="lp-project-copy lp-project-copy--ink">
                    <h3>lemon.blog</h3>
                    <p>Next.js 16 / React 19 / Motion / 把想法留在互联网上。</p>
                  </div>
                </TiltProject>
              </Reveal>
            </div>

            <Reveal className="lp-work-foot">
              <Link href="/projects" className="lp-textlink">
                More experiments
                <ArrowRight size={15} weight="bold" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </section>

        <section id="travel" className="lp-section lp-travel">
          <div className="lp-inner">
            <Reveal className="lp-travel-head">
              <div>
                <p className="lp-kicker">
                  <MapPin size={14} weight="fill" aria-hidden="true" />
                  Postcards / On the road
                </p>
                <h2 className="lp-section-title">
                  信号弱的地方，
                  <br />
                  <span className="lp-italic-accent">眼睛才在线。</span>
                </h2>
              </div>
              <div className="lp-travel-controls">
                <span className="lp-travel-count">07 trips · 375 frames</span>
                <button type="button" onClick={() => scrollStrip(-1)} aria-label="上一张照片">
                  <CaretLeft size={19} weight="bold" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => scrollStrip(1)} aria-label="下一张照片">
                  <CaretRight size={19} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>

          <div className="lp-strip-shell">
            <div
              ref={stripRef}
              className="lp-strip"
              tabIndex={0}
              aria-label="旅行照片横向浏览"
            >
              {TRAVEL_SHOTS.map((shot, index) => (
                <Reveal key={shot.city} delay={index * 0.06}>
                  <figure className={`lp-postcard lp-postcard--${index + 1}`}>
                    <div className="lp-postcard-media">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 84vw, 45vw"
                        className="lp-postcard-img"
                      />
                      <div className="lp-postcard-shade" aria-hidden="true" />
                      <span className="lp-postcard-stamp">{shot.date}</span>
                      <figcaption className="lp-postcard-caption">
                        <span className="lp-postcard-city">
                          {shot.city}
                          <small>{shot.en}</small>
                        </span>
                        <span className="lp-postcard-line">{shot.caption}</span>
                      </figcaption>
                    </div>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lp-inner lp-travel-foot">
            <p className="lp-travel-note">
              带上相机，往地图空白的地方走。
              <br />
              这里收集了 7 段旅程、375 张照片。
            </p>
            <Link href="/travel" className="lp-textlink">
              Open the travel log
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="about" className="lp-section lp-about">
          <div className="lp-inner">
            <div className="lp-about-grid">
              <Reveal className="lp-portrait-wrap">
                <figure className="lp-portrait">
                  <Image
                    src="/images/avatar.jpg"
                    alt="lemon 拿着相机对镜拍摄的头像"
                    fill
                    unoptimized
                    sizes="(max-width: 900px) 72vw, 360px"
                    className="lp-portrait-img"
                  />
                </figure>
                <span className="lp-portrait-sticker" aria-hidden="true">
                  Hohhot
                  <br />
                  Made with
                  <br />
                  curiosity
                </span>
              </Reveal>

              <Reveal className="lp-about-copy" delay={0.08}>
                <p className="lp-kicker">About / Off the clock</p>
                <h2 className="lp-about-title">
                  Engineer by day.
                  <br />
                  <span className="lp-outline-text">Explorer by instinct.</span>
                </h2>
                <p className="lp-about-text">
                  我是 lemon，一名住在呼和浩特的 Java 后端工程师。工作时把复杂系统拆开看，闲暇时喜欢摄影、旅行，以及把刚弄明白的东西写下来。
                </p>
                <div className="lp-about-actions">
                  <a className="lp-btn lp-btn--acid" href="mailto:lengmodkx@gmail.com">
                    Say hello
                    <EnvelopeSimple size={17} weight="bold" aria-hidden="true" />
                  </a>
                  <Link className="lp-textlink" href="/about">
                    More about me
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
                <div className="lp-about-mini">
                  <Link href="/thoughts">Thoughts</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/friends">Friends</Link>
                  <span aria-hidden="true">/</span>
                  <a href="https://github.com/lengmodkx" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <a href="#top" className="lp-brand lp-brand--footer">
            <span className="lp-brand-mark">L</span>
            <span className="lp-brand-name">lemon</span>
          </a>
          <p>© 2026 lemon / Built with curiosity &amp; motion.</p>
          <a href="#top" className="lp-back-top">
            Back to top
            <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

function PostPreview({ post, index }: { post: PrototypePost; index: number }) {
  const art = artForPost(post, index);

  return (
    <div className="lp-preview-card">
      <div className="lp-preview-media">
        {art.kind === 'photo' ? (
          <Image
            src={art.src}
            alt={art.alt}
            fill
            unoptimized
            sizes="320px"
            className="lp-preview-photo"
          />
        ) : (
          <div className={`lp-preview-type lp-preview-type--${art.tone}`}>
            <span className="lp-preview-type-kicker">{art.meta}</span>
            <span className={`lp-preview-word lp-preview-word--${art.word.length > 3 ? 'long' : 'short'}`}>
              {art.word}
            </span>
            <span className="lp-preview-type-cross" aria-hidden="true">
              +
            </span>
          </div>
        )}
      </div>
      <div className="lp-preview-foot">
        <span>{formatDate(post.date)}</span>
        <span>{post.tags.slice(0, 2).map(shortTag).join(' / ')}</span>
        <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
      </div>
    </div>
  );
}
