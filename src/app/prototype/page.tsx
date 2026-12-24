import AcidLemonHome, {
  type PrototypePost,
} from '@/components/prototype/AcidLemonHome';
import { getAllPosts } from '@/lib/posts';

export default function PrototypePage() {
  const posts: PrototypePost[] = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    date: new Date(post.date).toISOString().slice(0, 10),
    description: post.description,
    tags: post.tags,
  }));

  return <AcidLemonHome posts={posts} />;
}
