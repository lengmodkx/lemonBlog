import HomeView, { type HomePost } from '@/components/home/HomeView';
import { getAllPosts } from '@/lib/posts';
import { getTravelData, getTravelStats } from '@/lib/travel';
import type { TravelPhoto } from '@/types/travel';

const HOME_TRAVEL_PHOTO_IDS = ['dkx05219', 'ck02', 'dkx05021', 'dkx05828', 'dkx04756'];
const HOME_TRAVEL_PHOTO_COUNT = 5;

function isLandscape(photo: TravelPhoto) {
  return (photo.width ?? 1600) >= (photo.height ?? 1067);
}

function pickTravelPhotos(photos: TravelPhoto[]) {
  const byId = new Map(photos.map((photo) => [photo.id, photo]));
  const picked = HOME_TRAVEL_PHOTO_IDS.map((id) => byId.get(id)).filter(
    (photo): photo is TravelPhoto => Boolean(photo),
  );

  if (picked.length < HOME_TRAVEL_PHOTO_COUNT) {
    for (const photo of photos) {
      if (picked.length >= HOME_TRAVEL_PHOTO_COUNT) break;
      if (picked.some((item) => item.id === photo.id)) continue;
      if (!isLandscape(photo)) continue;
      picked.push(photo);
    }
  }

  return picked.slice(0, HOME_TRAVEL_PHOTO_COUNT);
}

export default function Home() {
  const posts: HomePost[] = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    date: new Date(post.date).toISOString().slice(0, 10),
    description: post.description || post.excerpt || '',
    tags: post.tags,
    category: post.category,
    readingTime: post.readingTime,
    layout: post.layout,
  }));

  const { trips, photos } = getTravelData();
  const stats = getTravelStats(photos);

  return (
    <HomeView
      posts={posts}
      travelPhotos={pickTravelPhotos(photos)}
      tripCount={trips.length}
      frameCount={stats.photoCount}
    />
  );
}
