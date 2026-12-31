'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, MapPin } from '@phosphor-icons/react';
import RubberSegment from '@/components/reactbits/RubberSegment';
import CountUp from '@/components/reactbits/CountUp';
import AtlasCard from '@/components/blog-ui/AtlasCard';
import { useIsDarkTheme } from '@/lib/use-theme';
import PhotoGrid from './PhotoGrid';
import TimelineView from './TimelineView';
import TripJourneys from './TripJourneys';
import PhotoLightbox from './PhotoLightbox';
import { countPhotos } from '@/lib/travel-burst';
import type {
  CityMarker,
  ProvinceStats,
  TimelineMonth,
  TravelPhoto,
  TravelStats,
  TravelTrip,
  TravelVideo,
} from '@/types/travel';

const ChinaMap = dynamic(() => import('./ChinaMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[480px] md:h-[620px] flex items-center justify-center text-muted-foreground text-sm">
      地图加载中…
    </div>
  ),
});

export interface TravelGalleryProps {
  photos: TravelPhoto[];
  trips: TravelTrip[];
  videos: TravelVideo[];
  markers: CityMarker[];
  provinces: ProvinceStats[];
  timeline: TimelineMonth[];
  stats: TravelStats;
}

interface Selection {
  type: 'city' | 'province';
  name: string;
  photos: TravelPhoto[];
}

type ViewMode = 'journeys' | 'map' | 'timeline';

export default function TravelGallery({ photos, trips, videos, markers, provinces, timeline, stats }: TravelGalleryProps) {
  const isDark = useIsDarkTheme();
  const reduce = useReducedMotion();
  const [view, setView] = useState<ViewMode>('journeys');
  const [selection, setSelection] = useState<Selection | null>(null);
  const [lightbox, setLightbox] = useState<{ group: TravelPhoto[]; index: number } | null>(null);

  // ?view=map / ?view=timeline / ?photo=<id> 深链（挂载后异步读取，避免水合不匹配）
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const v = params.get('view');
      if (v === 'journeys' || v === 'map' || v === 'timeline') setView(v);
      // ?photo=<id> 直接打开灯箱（照片分享链接）
      const pid = params.get('photo');
      if (pid) {
        const idx = photos.findIndex((p) => p.id === pid);
        if (idx >= 0) setLightbox({ group: photos, index: idx });
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [photos]);

  const changeView = (v: ViewMode) => {
    setView(v);
    const url = new URL(window.location.href);
    url.searchParams.set('view', v);
    window.history.replaceState(null, '', url.toString());
  };

  const photoCountByCity = useMemo(
    () => new Map(markers.map((m) => [m.city, countPhotos(m.photos)])),
    [markers],
  );

  const openCity = (marker: CityMarker) =>
    setSelection({ type: 'city', name: marker.city, photos: marker.photos });

  const openProvince = (province: string) => {
    const list = photos.filter((p) => p.province === province);
    if (list.length > 0) setSelection({ type: 'province', name: province, photos: list });
  };

  return (
    <div className="space-y-8">
      {/* stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: '照片', num: stats.photoCount, unit: '张' },
          { label: '足迹', num: stats.cityCount, unit: '个城市' },
          { label: '点亮', num: stats.provinceCount, unit: '个省份' },
        ].map((item) => (
          <AtlasCard key={item.label} className="!p-4" spotlightIntensity={0.65} borderGlow={0.35}>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1.5 text-xl font-semibold text-foreground tabular-nums">
                <CountUp to={item.num} from={0} duration={0.9} trigger="load" />
                <span className="ml-1 text-xs font-normal text-muted-foreground">{item.unit}</span>
              </p>
            </div>
          </AtlasCard>
        ))}
        <AtlasCard className="!p-4" spotlightIntensity={0.65} borderGlow={0.35}>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              时间跨度
            </p>
            <p className="mt-1.5 text-base md:text-lg font-semibold text-foreground whitespace-nowrap tabular-nums">
              {stats.startDate ? `${stats.startDate.slice(0, 7)} ~ ${stats.endDate?.slice(0, 7)}` : '—'}
            </p>
          </div>
        </AtlasCard>
      </div>

      {/* view switch (React Bits RubberSegment) */}
      <div className="flex flex-wrap items-center gap-3">
        <RubberSegment
          items={[
            { value: 'journeys', label: '旅程' },
            { value: 'map', label: '地图' },
            { value: 'timeline', label: '时间线' },
          ]}
          value={view}
          onChange={(val) => changeView(val as ViewMode)}
          trackColor={isDark ? '#121114' : '#eae4da'}
          thumbColor={isDark ? '#d8bf9d' : '#8a5b30'}
          textColor={isDark ? '#948e84' : '#756e63'}
          activeTextColor={isDark ? '#1c150d' : '#fffaf2'}
          size="sm"
          radius={12}
          inset={4}
          equalSlots={true}
          aria-label="切换旅行视图"
        />
        <p className="text-xs text-muted-foreground hidden md:block">
          {view === 'map'
            ? '滚轮缩放、拖拽移动地图；点击城市圆点或省份查看照片'
            : view === 'timeline'
              ? '按拍摄时间倒序浏览'
              : '按行程翻阅每一天的光影'}
        </p>
      </div>

      {/* views */}
      <AnimatePresence mode="wait">
        {view === 'journeys' ? (
          <motion.div
            key="journeys"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <TripJourneys
              trips={trips}
              photos={photos}
              videos={videos}
              onPhotoClick={(_, index, group) => setLightbox({ group, index })}
            />
          </motion.div>
        ) : view === 'map' ? (
          <motion.div
            key="map"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <ChinaMap
                markers={markers}
                provinces={provinces}
                isDark={isDark}
                onCityClick={openCity}
                onProvinceClick={openProvince}
              />
            </div>

            <AnimatePresence>
              {selection && (
                <motion.section
                  key={selection.type + selection.name}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-border bg-card p-5 md:p-6"
                >
                  <header className="mb-5 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                        <MapPin size={18} className="text-accent" />
                        {selection.name}
                        <span className="text-xs font-normal text-muted-foreground">
                          {selection.type === 'city' ? '城市' : '省份'} · {countPhotos(selection.photos)} 张照片
                        </span>
                      </h3>
                      {selection.type === 'city' && photoCountByCity.has(selection.name) && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {selection.photos[0]?.date} 起在这里记录
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelection(null)}
                      aria-label="关闭地点面板"
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </header>
                  <PhotoGrid
                    photos={selection.photos}
                    onPhotoClick={(_, index) => setLightbox({ group: selection.photos, index })}
                  />
                </motion.section>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="timeline"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <TimelineView
              months={timeline}
              onPhotoClick={(_, index, group) => setLightbox({ group, index })}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {photos.length === 0 && (
        <p className="text-center text-sm text-muted-foreground py-12">
          还没有照片。往 content/travel/photos.json 里添加第一条记录吧。
        </p>
      )}

      <PhotoLightbox
        photos={lightbox?.group ?? []}
        index={lightbox?.index ?? null}
        onClose={() => setLightbox(null)}
        onNavigate={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
      />
    </div>
  );
}
