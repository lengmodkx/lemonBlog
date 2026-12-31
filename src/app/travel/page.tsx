import {
  getTravelData,
  getCityMarkers,
  getProvinceStats,
  getTimeline,
  getTravelStats,
} from '@/lib/travel';
import TravelGallery from '@/components/travel/TravelGallery';
import BlogPageHeader from '@/components/blog-ui/BlogPageHeader';

export const metadata = {
  title: 'Travel',
  description: '旅行画廊：按时间线浏览路上的照片，点亮走过的中国地图',
};

export default function TravelPage() {
  const { trips, photos, videos } = getTravelData();
  const markers = getCityMarkers(photos, trips);
  const provinces = getProvinceStats(photos);
  const timeline = getTimeline(photos);
  const stats = getTravelStats(photos);

  return (
    <div className="min-h-screen bg-background">
      <BlogPageHeader
        indexLabel="03 · FOOTPRINTS / GALLERY"
        title="Travel"
        accentWord="Atlas"
        description="用照片记录走过的路。在地图上点亮去过的省份，点开每一座城市，看看那里的光景；或者沿着时间线，一页页翻回那些日子。"
        metric={{ value: stats.photoCount, label: `${stats.provinceCount} 省 · ${stats.cityCount} 城` }}
      />

      <div className="max-w-5xl mx-auto px-6 py-10 md:py-12">
        <TravelGallery
          photos={photos}
          trips={trips}
          videos={videos}
          markers={markers}
          provinces={provinces}
          timeline={timeline}
          stats={stats}
        />
      </div>
    </div>
  );
}
