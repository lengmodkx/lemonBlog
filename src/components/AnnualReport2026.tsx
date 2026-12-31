'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import ClickSpark from '@/components/reactbits/ClickSpark';
import Particles from '@/components/reactbits/Particles';
import './annual2026/annual2026.css';
import { ANNUAL_THEMES, type AnnualThemeId } from './annual2026/themes';
import {
  ALL_SLIDE_IDS,
  BGM_SRC,
  CONCERTS,
  NAV_CHAPTERS,
  SUMMARY_MODAL_PAYLOAD,
  type ModalPayload,
} from './annual2026/data';
import AnnualNav from './annual2026/AnnualNav';
import HeroSection from './annual2026/HeroSection';
import MetricsSection from './annual2026/MetricsSection';
import ConcertsSection from './annual2026/ConcertsSection';
import WorkoutSection from './annual2026/WorkoutSection';
import MomentsSection from './annual2026/MomentsSection';
import JourneySection from './annual2026/JourneySection';
import CraftSection from './annual2026/CraftSection';
import FlavorsReflectionsSection from './annual2026/FlavorsReflectionsSection';
import KeywordsSection from './annual2026/KeywordsSection';
import FinalePosterSection from './annual2026/FinalePosterSection';
import DetailModal from './annual2026/DetailModal';

export default function AnnualReport2026() {
  const [themeId, setThemeId] = useState<AnnualThemeId>('night');
  const [motionOK, setMotionOK] = useState(false);
  const [activeChapter, setActiveChapter] = useState<string>('metrics');
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [modalPayload, setModalPayload] = useState<ModalPayload | null>(null);

  const mainRef = useRef<HTMLElement | null>(null);

  // Dual-channel audio state
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const trackRef = useRef<HTMLAudioElement | null>(null);
  const bgmPausedByConcertRef = useRef(false);
  const bgmFadeRafRef = useRef(0);

  const [isBgmPlaying, setIsBgmPlaying] = useState(false);
  const [isConcertPlaying, setIsConcertPlaying] = useState(false);
  const [concertIdx, setConcertIdx] = useState(0);
  const [trackTime, setTrackTime] = useState(0);
  const [trackDuration, setTrackDuration] = useState(0);
  const [statusTag, setStatusTag] = useState(CONCERTS[0].tag);

  const theme = ANNUAL_THEMES[themeId];
  const isAnyPlaying = isBgmPlaying || isConcertPlaying;
  const audioLabel = isConcertPlaying
    ? `♫ ${CONCERTS[concertIdx].song}`
    : isBgmPlaying
      ? '♫ 冬日 BGM'
      : '听见 2026';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionOK(!mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Unified scroll tracking: handles BOTH desktop window scroll (>= 1024px) AND mobile 100dvh snap container (< 1024px)
  useEffect(() => {
    const mainEl = mainRef.current;

    const update = () => {
      const isMobilePager = window.innerWidth < 1024 && mainEl != null;
      if (isMobilePager && mainEl) {
        const maxScroll = mainEl.scrollHeight - mainEl.clientHeight;
        const pct = maxScroll > 0 ? Math.min(1, Math.max(0, mainEl.scrollTop / maxScroll)) : 0;
        setScrollProgress(pct);

        const slideH = Math.max(1, mainEl.clientHeight);
        const idx = Math.min(
          ALL_SLIDE_IDS.length - 1,
          Math.max(0, Math.round(mainEl.scrollTop / slideH)),
        );
        setActiveSlideIdx(idx);
        const slideId = ALL_SLIDE_IDS[idx];
        setActiveChapter(slideId === 'top' ? 'metrics' : slideId);
        return;
      }

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0);

      if (docH > 0 && window.scrollY >= docH - 48) {
        setActiveChapter(NAV_CHAPTERS[NAV_CHAPTERS.length - 1].id);
        setActiveSlideIdx(ALL_SLIDE_IDS.length - 1);
        return;
      }

      const triggerY = window.innerHeight * 0.48;
      let current: string = NAV_CHAPTERS[0].id;
      let slideIdx = 0;
      ALL_SLIDE_IDS.forEach((id, i) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.getBoundingClientRect().top <= triggerY) {
          slideIdx = i;
          if (id !== 'top') current = id;
        }
      });
      setActiveSlideIdx(slideIdx);
      setActiveChapter(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    mainEl?.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      mainEl?.removeEventListener('scroll', update);
    };
  }, []);

  const handleJumpToSlide = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      const isMobilePager = window.innerWidth < 1024 && mainRef.current != null;
      if (isMobilePager && mainRef.current) {
        const idx = ALL_SLIDE_IDS.indexOf(id as (typeof ALL_SLIDE_IDS)[number]);
        if (idx >= 0) {
          mainRef.current.scrollTo({
            top: idx * mainRef.current.clientHeight,
            behavior: motionOK ? 'smooth' : 'auto',
          });
          return;
        }
      }
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: motionOK ? 'smooth' : 'auto' });
      } else {
        target.scrollIntoView({ behavior: motionOK ? 'smooth' : 'auto' });
      }
    },
    [motionOK],
  );

  const fadeBgm = useCallback((targetVol: number, durationMs: number, onDone?: () => void) => {
    const bgm = bgmRef.current;
    if (!bgm) return;
    window.cancelAnimationFrame(bgmFadeRafRef.current);
    const startVol = bgm.volume;
    const t0 = performance.now();

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / durationMs);
      bgm.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * p));
      if (p < 1) {
        bgmFadeRafRef.current = window.requestAnimationFrame(tick);
      } else {
        onDone?.();
      }
    };
    bgmFadeRafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const startBgm = useCallback(() => {
    const bgm = bgmRef.current;
    if (!bgm) return;
    bgm.muted = false;
    bgm.volume = 0.08;
    bgm
      .play()
      .then(() => {
        setIsBgmPlaying(true);
        bgmPausedByConcertRef.current = false;
        fadeBgm(0.42, 600);
      })
      .catch(() => {
        setIsBgmPlaying(false);
      });
  }, [fadeBgm]);

  const pauseBgm = useCallback(
    (byConcert: boolean) => {
      const bgm = bgmRef.current;
      if (!bgm) return;
      if (!bgm.paused) {
        bgmPausedByConcertRef.current = byConcert;
        fadeBgm(0.02, 240, () => {
          bgm.pause();
          setIsBgmPlaying(false);
        });
      } else {
        if (!byConcert) bgmPausedByConcertRef.current = false;
        setIsBgmPlaying(false);
      }
    },
    [fadeBgm],
  );

  const loadAndPlayConcert = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      const bgm = bgmRef.current;
      if (!track) return;

      const c = CONCERTS[idx];
      if (bgm && !bgm.paused) pauseBgm(true);

      const targetSrc = new URL(c.audio, window.location.href).href;
      if (track.src !== targetSrc) {
        track.pause();
        track.src = c.audio;
        track.load();
        setTrackTime(0);
        setTrackDuration(0);
      }

      track.muted = false;
      track.volume = 0.9;
      setStatusTag(`加载中 ·《${c.song}》`);

      track
        .play()
        .then(() => {
          setIsConcertPlaying(true);
          setStatusTag(`正在播放 · ${c.tag}`);
        })
        .catch(() => {
          setIsConcertPlaying(false);
          setStatusTag(`点击播放 · ${c.tag}`);
        });
    },
    [pauseBgm],
  );

  const handleSelectConcert = useCallback(
    (rawIdx: number, autoPlay: boolean) => {
      const nextIdx = (rawIdx + CONCERTS.length) % CONCERTS.length;
      const track = trackRef.current;
      const sameTrack = nextIdx === concertIdx;

      if (sameTrack && autoPlay) {
        if (isConcertPlaying && track && !track.paused) {
          track.pause();
          setIsConcertPlaying(false);
          setStatusTag(`已暂停 · ${CONCERTS[concertIdx].tag}`);
          if (bgmPausedByConcertRef.current) startBgm();
        } else {
          loadAndPlayConcert(concertIdx);
        }
        return;
      }

      setConcertIdx(nextIdx);
      setTrackTime(0);
      setTrackDuration(0);
      setStatusTag(autoPlay || isConcertPlaying ? `正在播放 · ${CONCERTS[nextIdx].tag}` : CONCERTS[nextIdx].tag);

      if (autoPlay || isConcertPlaying) {
        loadAndPlayConcert(nextIdx);
      } else if (track) {
        track.src = CONCERTS[nextIdx].audio;
      }
    },
    [concertIdx, isConcertPlaying, loadAndPlayConcert, startBgm],
  );

  const handleToggleConcertPlay = useCallback(() => {
    const track = trackRef.current;
    if (isConcertPlaying && track && !track.paused) {
      track.pause();
      setIsConcertPlaying(false);
      setStatusTag(`已暂停 · ${CONCERTS[concertIdx].tag}`);
      if (bgmPausedByConcertRef.current) startBgm();
    } else {
      loadAndPlayConcert(concertIdx);
    }
  }, [concertIdx, isConcertPlaying, loadAndPlayConcert, startBgm]);

  const handleToggleGlobalAudio = useCallback(() => {
    const track = trackRef.current;
    if (isConcertPlaying && track) {
      bgmPausedByConcertRef.current = false;
      track.pause();
      setIsConcertPlaying(false);
      setStatusTag(`已暂停 · ${CONCERTS[concertIdx].tag}`);
      return;
    }
    if (isBgmPlaying) pauseBgm(false);
    else startBgm();
  }, [concertIdx, isBgmPlaying, isConcertPlaying, pauseBgm, startBgm]);

  const handleScrub = useCallback((percent: number) => {
    const track = trackRef.current;
    if (!track || !Number.isFinite(track.duration) || track.duration <= 0) return;
    const nextSec = (percent / 100) * track.duration;
    track.currentTime = nextSec;
    setTrackTime(nextSec);
  }, []);

  const handleStartReport = useCallback(() => {
    if (!isBgmPlaying && !isConcertPlaying) startBgm();
    handleJumpToSlide('metrics');
  }, [handleJumpToSlide, isBgmPlaying, isConcertPlaying, startBgm]);

  useEffect(() => {
    const bgm = bgmRef.current;
    const track = trackRef.current;
    return () => {
      window.cancelAnimationFrame(bgmFadeRafRef.current);
      bgm?.pause();
      track?.pause();
    };
  }, []);

  return (
    <div
      className="annual-2026-root"
      data-annual-theme={theme.id}
      style={theme.cssVars as CSSProperties}
    >
      {/* Living ambient aurora + React Bits interactive constellation Particles */}
      <div className="annual-aurora-stage" aria-hidden="true">
        <div
          className="annual-aurora-orb annual-orb-a"
          style={{
            background: `radial-gradient(circle, ${theme.poster.glow1} 0%, transparent 68%)`,
          }}
        />
        <div
          className="annual-aurora-orb annual-orb-b"
          style={{
            background: `radial-gradient(circle, ${theme.poster.glow2} 0%, transparent 68%)`,
          }}
        />
        <div
          className="annual-aurora-orb annual-orb-c"
          style={{
            background: `radial-gradient(circle, ${theme.poster.glow3} 0%, transparent 68%)`,
          }}
        />
      </div>

      {motionOK && (
        <div
          className="fixed inset-0 z-[1] pointer-events-none"
          aria-hidden="true"
          style={{ opacity: theme.mode === 'dark' ? 0.65 : 0.45 }}
        >
          <Particles
            particleCount={75}
            particleSpread={9}
            speed={0.08}
            particleColors={[
              theme.cssVars['--a-accent'],
              theme.cssVars['--a-accent-2'],
              theme.cssVars['--a-ink-2'],
            ]}
            moveParticlesOnHover={true}
            particleHoverFactor={1.1}
            alphaParticles={true}
            particleBaseSize={65}
            connections={true}
            connectionDistance={1.9}
            twinkle={0.45}
            glow={0.35}
            clickBurst={true}
            lightMode={theme.mode === 'light'}
            pixelRatio={1}
          />
        </div>
      )}

      <ClickSpark
        sparkColor={[theme.cssVars['--a-accent'], theme.cssVars['--a-accent-2']]}
        sparkSize={9}
        sparkRadius={18}
        sparkCount={8}
        duration={380}
        disabled={!motionOK}
      >
        <AnnualNav
          activeChapter={activeChapter}
          activeSlideIdx={activeSlideIdx}
          theme={theme}
          onSelectTheme={setThemeId}
          onJumpToSlide={handleJumpToSlide}
          isAnyPlaying={isAnyPlaying}
          audioLabel={audioLabel}
          onToggleGlobalAudio={handleToggleGlobalAudio}
          scrollProgress={scrollProgress}
        />

        <main ref={mainRef} className="annual-snap-main relative z-10">
          <HeroSection
            theme={theme}
            motionOK={motionOK}
            onStartReport={handleStartReport}
            onOpenSummary={() => setModalPayload(SUMMARY_MODAL_PAYLOAD)}
          />

          <MetricsSection theme={theme} />

          <ConcertsSection
            theme={theme}
            concertIdx={concertIdx}
            isConcertPlaying={isConcertPlaying}
            currentTime={trackTime}
            duration={trackDuration}
            statusTag={statusTag}
            onSelectConcert={handleSelectConcert}
            onTogglePlay={handleToggleConcertPlay}
            onScrub={handleScrub}
          />

          <WorkoutSection theme={theme} />

          <MomentsSection theme={theme} />

          <JourneySection theme={theme} motionOK={motionOK} />

          <CraftSection theme={theme} onOpenModal={setModalPayload} />

          <FlavorsReflectionsSection theme={theme} motionOK={motionOK} />

          <KeywordsSection theme={theme} onOpenModal={setModalPayload} />

          <FinalePosterSection
            theme={theme}
            motionOK={motionOK}
            onSelectTheme={setThemeId}
            onBackToTop={() => handleJumpToSlide('top')}
          />
        </main>
      </ClickSpark>

      <DetailModal payload={modalPayload} onClose={() => setModalPayload(null)} />

      {/* Dual-channel audio elements */}
      <audio
        ref={bgmRef}
        src={BGM_SRC}
        loop
        preload="none"
        playsInline
        onPlaying={() => setIsBgmPlaying(true)}
        onPause={() => setIsBgmPlaying(false)}
      />
      <audio
        ref={trackRef}
        src={CONCERTS[0].audio}
        preload="none"
        playsInline
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (Number.isFinite(dur) && dur > 0) setTrackDuration(dur);
        }}
        onTimeUpdate={(e) => setTrackTime(e.currentTarget.currentTime)}
        onPlaying={() => {
          setIsConcertPlaying(true);
          setStatusTag(`正在播放 · ${CONCERTS[concertIdx].tag}`);
        }}
        onPause={(e) => {
          if (!e.currentTarget.ended) setIsConcertPlaying(false);
        }}
        onEnded={() => handleSelectConcert(concertIdx + 1, true)}
        onError={() => {
          setIsConcertPlaying(false);
          setStatusTag(`音频加载异常 · ${CONCERTS[concertIdx].tag}`);
        }}
      />
    </div>
  );
}
