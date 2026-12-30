'use client';

import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import PhotoLightbox from '@/components/travel/PhotoLightbox';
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
  const handlePlanetReady = useCallback(() => setPlanetReady(true), []);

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
          <Link href="/2026" onClick={() => setMenuOpen(false)}>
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
          <div className="hero-copy">
            <p className="eyebrow">JAVA BACKEND ENGINEER / HOHHOT</p>
            <h1>
              在系统与山海之间，
              <br />
              写一点自己的<span className="gold">星图</span>。
            </h1>
            <p className="hero-lead">
              这里是 lemon 的个人手记。记录代码与系统，也记录摄影、旅行，以及一些不按计划发生的灵感。
            </p>
            <div className="hero-actions">
              <a className="link-main" href="#writing">
                翻开手记 <span aria-hidden="true">↓</span>
              </a>
              <a className="link-quiet" href="#travel">
                看看旅行 ↗
              </a>
            </div>
          </div>

          <div className="orbit-stage">
            <div className="orbit-canvas">
              {!planetReady && <div className="orbit-fallback" aria-hidden="true" />}
              <PlanetScene onReady={handlePlanetReady} />
            </div>
            <nav className="orbit-labels" aria-label="轨道导航">
              <a className="orbit-label notes" href="#writing">
                <span className="node" aria-hidden="true" />
                <span className="cn">手记</span>
                <span className="en">NOTES</span>
              </a>
              <a className="orbit-label work" href="#work">
                <span className="node" aria-hidden="true" />
                <span className="cn">作品</span>
                <span className="en">WORK</span>
              </a>
              <a className="orbit-label travel" href="#travel">
                <span className="node" aria-hidden="true" />
                <span className="cn">旅行</span>
                <span className="en">TRAVEL</span>
              </a>
              <a className="orbit-label about" href="#about">
                <span className="node" aria-hidden="true" />
                <span className="cn">关于</span>
                <span className="en">ABOUT</span>
              </a>
            </nav>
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
            <div className="works" data-reveal style={{ '--delay': '.08s' } as CSSProperties}>
              {FEATURED_PROJECTS.map((project, index) => (
                <a
                  className="work"
                  href={project.href}
                  key={project.title}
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
                青甘大环线，{tripCount} 段旅程，{frameCount} 帧。照片比记忆更诚实一点。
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
                    <Image
                      src={photoUrl(homePhotos[0].thumb || homePhotos[0].src)}
                      alt={homePhotos[0].caption || `${homePhotos[0].city} · ${homePhotos[0].date}`}
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 92vw, 520px"
                    />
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
                      <Image
                        src={photoUrl(photo.thumb || photo.src)}
                        alt={photo.caption || `${photo.city} · ${photo.date}`}
                        fill
                        unoptimized
                        sizes="(max-width: 900px) 45vw, 250px"
                      />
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
                  <Image
                    src="/images/avatar.jpg"
                    alt="lemon 拿着相机对镜拍摄的头像"
                    width={66}
                    height={66}
                  />
                  <div>
                    <strong>lemon</strong>
                    <span>Java backend engineer / Hohhot</span>
                  </div>
                </div>
                <p>
                  我是 lemon，一名住在呼和浩特的 Java 后端工程师。工作时把复杂系统拆开看，闲暇时喜欢摄影、旅行，以及把刚弄明白的东西写下来。
                </p>
                <div className="about-links">
                  <a className="text-link" href="mailto:lengmodkx@gmail.com">
                    写封信给我 ↗
                  </a>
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
  );
}
