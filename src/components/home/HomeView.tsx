'use client';

import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import PhotoLightbox from '@/components/travel/PhotoLightbox';
import LightRays from '@/components/reactbits/LightRays';
import BlurText from '@/components/reactbits/BlurText';
import ShinyText from '@/components/reactbits/ShinyText';
import DecryptedText from '@/components/reactbits/DecryptedText';
import Magnet from '@/components/reactbits/Magnet';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import GlareHover from '@/components/reactbits/GlareHover';
import CircularText from '@/components/reactbits/CircularText';
import ClickSpark from '@/components/reactbits/ClickSpark';
import CountUp from '@/components/reactbits/CountUp';
import AtlasStarButton from '@/components/blog-ui/AtlasStarButton';
import { useMotionOK } from '@/components/blog-ui/useMotionOK';
import { photoUrl } from '@/lib/photo-url';
import type { TravelPhoto } from '@/types/travel';

const PlanetScene = dynamic(() => import('./PlanetScene'), { ssr: false });

export interface HomePost {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  category?: string;
  readingTime?: number;
  layout?: 'default' | 'review' | 'annual';
}

export interface HomeViewProps {
  posts: HomePost[];
  travelPhotos: TravelPhoto[];
  tripCount: number;
  frameCount: number;
}

interface FeaturedProject {
  kind: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
}

const HOME_NOTE_LIMIT = 4;

const ORBIT_STATIONS = [
  { id: 'notes', href: '#writing', cn: '手记', en: 'NOTES', phaseOffset: -2.72 },
  { id: 'work', href: '#work', cn: '作品', en: 'WORK', phaseOffset: -1.15 },
  { id: 'travel', href: '#travel', cn: '旅行', en: 'TRAVEL', phaseOffset: 0.42 },
  { id: 'about', href: '#about', cn: '关于', en: 'ABOUT', phaseOffset: 1.99 },
] as const;

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    kind: 'Desktop tool / Rust',
    title: 'ExamScan',
    description: '面向高速扫描仪的原生桌面客户端。边扫边传，按考号命名，本地留档。',
    tags: ['WinRT', 'A3 duplex', 'Local backup'],
    href: 'https://github.com/lengmodkx/ExamScan',
  },
  {
    kind: 'Recognition engine / Python',
    title: 'OMR / Service',
    description: '答题卡客观题识别，基于 Python、Streamlit 与 OpenCV。',
    tags: ['Python', 'OpenCV', 'Streamlit'],
    href: 'https://github.com/lengmodkx/omr-service-streamlit',
  },
  {
    kind: 'Personal lab / Next.js',
    title: 'lemon.blog',
    description: '你正在看的这个博客。把想法、照片和实验留在互联网上。',
    tags: ['Next.js', 'React', 'Motion'],
    href: 'https://github.com/lengmodkx/lemonBlog',
  },
];

function formatShortDate(value: string) {
  const parts = value.split('-');
  if (parts.length < 3) return value;
  return `${parts[1]}.${parts[2]}`;
}

function formatDate(value: string) {
  return value.replace(/-/g, '.');
}

function Clock() {
  const [text, setText] = useState('UTC+8');

  useEffect(() => {
    const update = () => {
      try {
        const time = new Intl.DateTimeFormat('zh-CN', {
          timeZone: 'Asia/Shanghai',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setText(`UTC+8 ${time}`);
      } catch {
        setText('UTC+8');
      }
    };
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return <span id="home-clock">{text}</span>;
}

export default function HomeView({ posts, travelPhotos, tripCount, frameCount }: HomeViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLElement>(null);
  const [planetReady, setPlanetReady] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const motionOK = useMotionOK();
  const handlePlanetReady = useCallback(() => setPlanetReady(true), []);

  // 60fps elliptical orbital motion for the 4 desktop navigation stations (zero React re-renders)
  const orbitNodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const orbitAngleRef = useRef(0);
  const orbitSpeedRef = useRef(0.16);
  const orbitPausedRef = useRef(false);

  const handleOrbitNudge = useCallback((deltaRadians: number) => {
    orbitAngleRef.current += deltaRadians;
  }, []);

  const handleFirstDrag = useCallback(() => {
    setHasDragged(true);
  }, []);

  useEffect(() => {
    if (!motionOK) return;

    const RX = 39.5; // % of orbit-stage width
    const RY = 27.5; // % of orbit-stage height
    const TILT = -0.28; // -16deg matching Saturn's rings
    const cosT = Math.cos(TILT);
    const sinT = Math.sin(TILT);
    const BASE_SPEED = 0.16; // rad/s (~39s full orbit, calm and unmistakably alive)

    const applyPositions = () => {
      const isDesktop = window.innerWidth > 900;
      ORBIT_STATIONS.forEach((station, idx) => {
        const el = orbitNodeRefs.current[idx];
        if (!el) return;
        if (!isDesktop) {
          el.style.left = '';
          el.style.top = '';
          el.style.transform = '';
          el.style.opacity = '';
          el.style.zIndex = '';
          return;
        }
        const a = orbitAngleRef.current + station.phaseOffset;
        const ex = RX * Math.cos(a);
        const ey = RY * Math.sin(a);
        const x = 50 + ex * cosT - ey * sinT;
        const y = 50 + ex * sinT + ey * cosT;
        const depth = Math.sin(a); // -1 (far back) .. +1 (front)
        const scale = 0.92 + 0.12 * ((depth + 1) * 0.5);
        const opacity = 0.68 + 0.32 * ((depth + 1) * 0.5);
        el.style.left = `${x.toFixed(2)}%`;
        el.style.top = `${y.toFixed(2)}%`;
        el.style.transform = `translate3d(-50%, -50%, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = depth >= 0 ? '4' : '2';
      });
    };

    applyPositions();

    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const targetSpeed = orbitPausedRef.current ? 0 : BASE_SPEED;
      orbitSpeedRef.current += (targetSpeed - orbitSpeedRef.current) * 0.1;
      orbitAngleRef.current += orbitSpeedRef.current * dt;
      applyPositions();
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const onResize = () => applyPositions();
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [motionOK]);

  const shownPosts = posts.slice(0, HOME_NOTE_LIMIT);
  const year = posts[0]?.date?.slice(0, 4) ?? '2026';
  const currentYear = new Date().getFullYear();
  const homePhotos = travelPhotos.slice(0, 5);

  useEffect(() => {
    const head = headRef.current;
    if (!head) return;
    const updateHead = () => head.classList.toggle('scrolled', window.scrollY > 18);
    updateHead();
    window.addEventListener('scroll', updateHead, { passive: true });
    return () => window.removeEventListener('scroll', updateHead);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (items.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <ClickSpark
      sparkColor="#d8bf9d"
      sparkSize={8}
      sparkRadius={16}
      sparkCount={6}
      duration={420}
    >
    <div className="night-atlas js" id="top" ref={rootRef}>
      <header className="site-head" ref={headRef}>
        <a className="brand" href="#top" aria-label="Lemon 首页">
          lemon<span className="brand-sub">/ 手记</span>
        </a>
        <nav className={`head-nav${menuOpen ? ' open' : ''}`} id="home-nav" aria-label="主导航">
          <a href="#top" aria-current="page" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <Link href="/blog" onClick={() => setMenuOpen(false)}>
            Posts
          </Link>
          <Link href="/projects" onClick={() => setMenuOpen(false)}>
            Projects
          </Link>
          <Link href="/friends" onClick={() => setMenuOpen(false)}>
            Friends
          </Link>
          <Link href="/travel" onClick={() => setMenuOpen(false)}>
            Travel
          </Link>
          <Link href="/thoughts" onClick={() => setMenuOpen(false)}>
            Thoughts
          </Link>
          <Link href="/2026" className="nav-annual" onClick={() => setMenuOpen(false)}>
            2026
          </Link>
          <Link href="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
        </nav>
        <div className="head-meta">
          <span>Hohhot</span>
          <i aria-hidden="true" />
          <Clock />
        </div>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="home-nav"
          aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </header>

      <div className="home-main">
        <section className="hero" id="hero">
          {/* Warm brass observatory LightRays behind PlanetScene & copy */}
          <div className="hero-rays" aria-hidden="true">
            {motionOK && (
              <LightRays
                raysOrigin="top-right"
                raysColor="#d8bf9d"
                raysSpeed={0.55}
                lightSpread={0.78}
                rayLength={1.65}
                rayDensity={0.8}
                tilt={-0.18}
                raySharpness={0.35}
                glow={0.5}
                haze={0.28}
                atmosphere={0}
                intensity={0.44}
                opacity={0.56}
                fadeDistance={1.1}
                followMouse={false}
                cursorShadow={false}
                clickPulse={false}
                intro={false}
                maxDevicePixelRatio={1}
              />
            )}
          </div>

          <div className="hero-copy">
            <p className="eyebrow">
              <DecryptedText
                text="BACKEND ENGINEER · PHOTOGRAPHER · HOHHOT"
                animateOn="view"
                sequential={true}
                speed={28}
              />
            </p>
            <h1>
              <BlurText
                text="把秩序交给代码，"
                animateBy="letters"
                delay={34}
                stepDuration={0.34}
                trigger="load"
                className="block"
              />
              <span>
                把目光留给
                <ShinyText
                  text="山海与光"
                  color="#d8bf9d"
                  shineColor="#fff5e4"
                  speed={4.4}
                  className="gold"
                />
                。
              </span>
            </h1>
            <p className="hero-lead">
              这里是 lemon 的数字手记——记录分布式架构与一线排障、开源实验、a6700 镜头里的山河，以及值得反复翻看的清醒时刻。
            </p>
            <div className="hero-actions">
              <Magnet padding={26} magnetStrength={3.5} disabled={!motionOK}>
                <a className="link-main" href="#writing">
                  翻开手记 <span aria-hidden="true">↓</span>
                </a>
              </Magnet>
              <Link className="link-quiet link-annual" href="/2026">
                2026 年度唱片 ↗
              </Link>
              <a className="link-quiet" href="#travel">
                看看旅行 ↗
              </a>
            </div>
          </div>

          <div className="orbit-stage">
            {/* Tilted hairline elliptical star-track for desktop orbiting stations */}
            <svg
              className="orbit-guide-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <ellipse
                cx="50"
                cy="50"
                rx="39.5"
                ry="27.5"
                transform="rotate(-16 50 50)"
                fill="none"
                stroke="rgba(216, 191, 157, 0.16)"
                strokeWidth="0.22"
                strokeDasharray="1.1 1.6"
              />
            </svg>

            <div className="orbit-canvas" title="拖拽旋转星球与星图">
              {!planetReady && <div className="orbit-fallback" aria-hidden="true" />}
              <PlanetScene
                onReady={handlePlanetReady}
                onOrbitNudge={handleOrbitNudge}
                onFirstDrag={handleFirstDrag}
              />
            </div>

            <nav className="orbit-labels" aria-label="轨道导航">
              {ORBIT_STATIONS.map((station, idx) => (
                <div
                  key={station.id}
                  ref={(el) => {
                    orbitNodeRefs.current[idx] = el;
                  }}
                  className={`orbit-label-slot station-${station.id}`}
                  onMouseEnter={() => {
                    orbitPausedRef.current = true;
                  }}
                  onMouseLeave={() => {
                    orbitPausedRef.current = false;
                  }}
                  onFocus={() => {
                    orbitPausedRef.current = true;
                  }}
                  onBlur={() => {
                    orbitPausedRef.current = false;
                  }}
                >
                  <Magnet padding={16} magnetStrength={2.8} disabled={!motionOK}>
                    <a className="orbit-label" href={station.href}>
                      <span className="node" aria-hidden="true" />
                      <span className="cn">{station.cn}</span>
                      <span className="en">{station.en}</span>
                    </a>
                  </Magnet>
                </div>
              ))}
            </nav>

            <div
              className={`orbit-drag-hint${hasDragged ? ' is-hidden' : ''}`}
              aria-hidden="true"
            >
              <span className="orbit-drag-dot" />
              <span>DRAG TO ORBIT · 拖拽旋转星图</span>
            </div>
          </div>

          <div className="hero-foot" aria-hidden="true">
            <span>Portfolio / {year}</span>
            <span>
              {String(tripCount).padStart(2, '0')} trips / {frameCount} frames
            </span>
            <span>Hohhot, CN</span>
          </div>
        </section>

        <section className="section" id="writing">
          <div className="container">
            <div className="section-rail" data-reveal>
              <span className="rail-index">01</span>
              <span>手记 / Notes</span>
              <span className="rail-line" aria-hidden="true" />
              <Link className="rail-link" href="/blog">
                全部 {String(posts.length).padStart(2, '0')} 篇 ↗
              </Link>
            </div>
            <div className="section-intro" data-reveal>
              <h2>
                把想明白的事，
                <br />
                慢慢写下来。
              </h2>
              <p>系统、故障、代码，也有旅行和生活。偶尔认真，偶尔走神。</p>
            </div>
            <div className="notes" data-reveal style={{ '--delay': '.08s' } as CSSProperties}>
              <aside className="notes-year" aria-label="年份">
                <span>{year}</span>
                <small>{String(posts.length).padStart(2, '0')} ENTRIES</small>
              </aside>
              <div className="notes-list">
                {shownPosts.map((post) => {
                  const meta = [
                    post.category || post.tags[0] || '手记',
                    post.readingTime ? `约 ${post.readingTime} 分` : null,
                  ]
                    .filter(Boolean)
                    .join(' / ');
                  return (
                    <Link className="note" href={`/blog/${post.slug}`} key={post.slug}>
                      <time dateTime={post.date}>{formatShortDate(post.date)}</time>
                      <div>
                        <h3>
                          {post.title}
                          {post.layout === 'review' && <span className="review-tag">Review</span>}
                          {post.layout === 'annual' && <span className="review-tag">2026 年度</span>}
                        </h3>
                        {post.description && <p>{post.description}</p>}
                      </div>
                      <span className="note-meta">{meta}</span>
                      <span className="note-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container">
            <div className="section-rail" data-reveal>
              <span className="rail-index">02</span>
              <span>作品 / Work</span>
              <span className="rail-line" aria-hidden="true" />
              <Link className="rail-link" href="/projects">
                更多项目 ↗
              </Link>
            </div>
            <div className="section-intro" data-reveal>
              <h2>
                把复杂的东西，
                <br />
                做成顺手的小工具。
              </h2>
              <p>从答题卡扫描到 OMR 识别，再到这个博客。喜欢把麻烦的部分留在背后。</p>
            </div>
            <div className="works works-spotlight" data-reveal style={{ '--delay': '.08s' } as CSSProperties}>
              {FEATURED_PROJECTS.map((project, index) => (
                <SpotlightCard
                  key={project.title}
                  theme="dark"
                  spotlightColor="rgba(216, 191, 157, 0.16)"
                  intensity={0.85}
                  borderGlow={0.45}
                  className="!rounded-2xl !p-0 !bg-[rgba(13,12,14,0.82)] !border-[rgba(238,232,221,0.12)]"
                >
                  <a
                    className="work work-card"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="work-no">{String(index + 1).padStart(2, '0')}</span>
                    <div className="work-main">
                      <p className="work-kind">{project.kind}</p>
                      <h3>{project.title}</h3>
                      <p className="work-desc">{project.description}</p>
                    </div>
                    <span className="work-tags">{project.tags.join(' / ')}</span>
                    <span className="work-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="travel">
          <div className="container">
            <div className="section-rail" data-reveal>
              <span className="rail-index">03</span>
              <span>旅行 / Travel</span>
              <span className="rail-line" aria-hidden="true" />
              <Link className="rail-link" href="/travel">
                打开旅行日志 ↗
              </Link>
            </div>
            <div className="section-intro" data-reveal>
              <h2>
                信号弱的地方，
                <br />
                眼睛才在线。
              </h2>
              <p>
                青甘大环线，<CountUp to={tripCount} from={0} duration={0.9} trigger="view" className="text-[#d8bf9d]" /> 段旅程，<CountUp to={frameCount} from={0} duration={1.1} trigger="view" className="text-[#d8bf9d]" /> 帧。照片比记忆更诚实一点。
              </p>
            </div>
            <div
              className="travel-layout"
              data-reveal
              style={{ '--delay': '.08s' } as CSSProperties}
            >
              {homePhotos.length > 0 && (
                <button
                  type="button"
                  className="photo photo-main"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`查看照片详情：${homePhotos[0].city}，${homePhotos[0].date}`}
                >
                  <span className="photo-frame">
                    <GlareHover
                      width="100%"
                      height="100%"
                      background="transparent"
                      borderRadius="13px"
                      borderColor="transparent"
                      glareColor="#e8d3b7"
                      glareOpacity={0.14}
                      transitionDuration={750}
                    >
                      <Image
                        src={photoUrl(homePhotos[0].thumb || homePhotos[0].src)}
                        alt={homePhotos[0].caption || `${homePhotos[0].city} · ${homePhotos[0].date}`}
                        fill
                        unoptimized
                        sizes="(max-width: 900px) 92vw, 520px"
                      />
                    </GlareHover>
                  </span>
                  <span className="photo-meta">
                    <strong>{homePhotos[0].city}</strong>
                    <span>{formatDate(homePhotos[0].date)}</span>
                  </span>
                </button>
              )}
              <div className="travel-grid">
                {homePhotos.slice(1, 5).map((photo, index) => (
                  <button
                    type="button"
                    className="photo"
                    key={photo.id}
                    onClick={() => setLightboxIndex(index + 1)}
                    aria-label={`查看照片详情：${photo.city}，${photo.date}`}
                  >
                    <span className="photo-frame">
                      <GlareHover
                        width="100%"
                        height="100%"
                        background="transparent"
                        borderRadius="13px"
                        borderColor="transparent"
                        glareColor="#e8d3b7"
                        glareOpacity={0.14}
                        transitionDuration={750}
                      >
                        <Image
                          src={photoUrl(photo.thumb || photo.src)}
                          alt={photo.caption || `${photo.city} · ${photo.date}`}
                          fill
                          unoptimized
                          sizes="(max-width: 900px) 45vw, 250px"
                        />
                      </GlareHover>
                    </span>
                    <span className="photo-meta">
                      <strong>{photo.city}</strong>
                      <span>{formatDate(photo.date)}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="section-rail" data-reveal>
              <span className="rail-index">04</span>
              <span>关于 / About</span>
              <span className="rail-line" aria-hidden="true" />
              <Link className="rail-link" href="/about">
                更多关于我 ↗
              </Link>
            </div>
            <div className="about-grid" data-reveal style={{ '--delay': '.06s' } as CSSProperties}>
              <h2>
                写可靠的系统，
                <br />
                也收集不按计划
                <br />
                发生的<span className="gold">灵感</span>。
              </h2>
              <div className="about-side">
                <div className="about-person">
                  <div className="about-avatar-orbit">
                    {motionOK && (
                      <div className="about-avatar-ring" aria-hidden="true">
                        <CircularText
                          text="LEMON • NIGHT ATLAS • HOHHOT • "
                          spinDuration={28}
                          onHover="slowDown"
                          size={94}
                          fontSize={7.5}
                          fontWeight={600}
                          color="rgba(216, 191, 157, 0.55)"
                        />
                      </div>
                    )}
                    <Image
                      src="/images/avatar.jpg"
                      alt="lemon 拿着相机对镜拍摄的头像"
                      width={66}
                      height={66}
                    />
                  </div>
                  <div>
                    <strong>lemon</strong>
                    <span>Java backend engineer / Hohhot</span>
                  </div>
                </div>
                <p>
                  我是 lemon，一名住在呼和浩特的 Java 后端工程师。工作时把复杂系统拆开看，闲暇时喜欢摄影、旅行，以及把刚弄明白的东西写下来。
                </p>
                <div className="about-links">
                  <AtlasStarButton href="mailto:lengmodkx@gmail.com" forceDark={true}>
                    写封信给我 ↗
                  </AtlasStarButton>
                  <Link className="text-link" href="/about">
                    关于我
                  </Link>
                  <Link className="text-link" href="/thoughts">
                    碎念
                  </Link>
                  <Link className="text-link" href="/friends">
                    朋友们
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {currentYear} lemon / 手记</span>
          <div className="footer-links">
            <Link href="/blog">手记</Link>
            <Link href="/projects">作品</Link>
            <Link href="/travel">旅行</Link>
            <Link href="/thoughts">碎念</Link>
            <Link href="/friends">朋友</Link>
            <Link href="/about">关于</Link>
            <a href="https://github.com/lengmodkx" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://twitter.com/DKX_LM" target="_blank" rel="noreferrer">
              Twitter
            </a>
            <a href="https://t.me/lemon2Judy" target="_blank" rel="noreferrer">
              Telegram
            </a>
            <a
              href="https://cloud.umami.is/share/zpSFsgjbd68Fuk3l"
              target="_blank"
              rel="noreferrer"
            >
              Analytics
            </a>
          </div>
        </div>
      </footer>

      <PhotoLightbox
        photos={homePhotos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(index) => setLightboxIndex(index)}
      />
    </div>
    </ClickSpark>
  );
}
