'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { List, Moon, Sun, X } from '@phosphor-icons/react';
import Magnet from '@/components/reactbits/Magnet';
import { useMotionOK } from '@/components/blog-ui/useMotionOK';
import { useIsDarkTheme } from '@/lib/use-theme';

export default function Navbar() {
  const pathname = usePathname();
  const isDarkMode = useIsDarkTheme();
  const motionOK = useMotionOK();
  const [menuOpen, setMenuOpen] = useState(false);

  // 路由变化时收起移动端菜单（渲染期调整，无需 effect）
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    // The Night Atlas homepage is a deliberately dark experience. Inner
    // pages keep the saved light/dark preference.
    if (pathname === '/') {
      document.documentElement.classList.add('dark');
      return;
    }
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode, pathname]);

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
    window.dispatchEvent(new StorageEvent('storage', { key: 'theme' }));
  };

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Posts', href: '/blog' },
    { name: 'Projects', href: '/projects' },
    { name: 'Friends', href: '/friends' },
    { name: 'Travel', href: '/travel' },
    { name: 'Thoughts', href: '/thoughts' },
    { name: '2026', href: '/2026', highlight: true },
    { name: 'About', href: '/about' },
  ];

  if (pathname === '/' || pathname === '/2026' || pathname === '/blog/2026-annual-report') return null;

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-baseline gap-2 group">
            <span className="font-display text-2xl leading-none tracking-tight text-foreground group-hover:text-accent transition-colors">
              lemon
            </span>
            <span className="hidden sm:inline text-[10px] tracking-[0.14em] text-muted-foreground">
              / 手记
            </span>
          </Link>

          {/* 桌面端：弹性滑轨导航 */}
          <div className="hidden md:flex items-center gap-1.5">
            {navigation.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-3 py-1.5 rounded-full text-sm transition-colors ${
                    active
                      ? 'text-foreground font-medium'
                      : item.highlight
                        ? 'text-accent hover:text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="blog-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-accent/12 border border-accent/30"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {item.highlight && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    {item.name}
                  </span>
                </Link>
              );
            })}

            <div className="h-4 w-px bg-border mx-2" />

            <Magnet padding={18} magnetStrength={4} disabled={!motionOK}>
              <button
                type="button"
                onClick={toggleDarkMode}
                className="p-2 text-muted-foreground hover:text-accent transition-colors rounded-full hover:bg-muted cursor-pointer"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Sun size={18} weight="regular" />
                ) : (
                  <Moon size={18} weight="regular" />
                )}
              </button>
            </Magnet>
          </div>

          {/* 移动端：主题切换 + 汉堡菜单 */}
          <div className="flex md:hidden items-center gap-1">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun size={18} weight="regular" />
              ) : (
                <Moon size={18} weight="regular" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
              aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <List size={20} />}
            </button>
          </div>
        </div>

        {/* 移动端下拉菜单 */}
        {menuOpen && (
          <div className="md:hidden pb-4 pt-1 grid grid-cols-2 gap-1.5">
            {navigation.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                    active
                      ? 'bg-accent/12 text-foreground font-medium border border-accent/25'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
