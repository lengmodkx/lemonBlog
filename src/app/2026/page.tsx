import type { Metadata } from 'next';
import AnnualReport2026 from '@/components/AnnualReport2026';

export const metadata: Metadata = {
  title: '2026 年度人生唱片',
  description: '365 天零断更、77.5 万字、21.99B AI 算力、4 场现场演出与 8 省市山河——Lemon 的 2026 交互式年度总结。',
  openGraph: {
    title: '2026 年度人生唱片 · Lemon',
    description: '365 天零断更、77.5 万字、21.99B AI 算力、4 场现场演出与 8 省市山河——Lemon 的 2026 交互式年度总结。',
    type: 'website',
    url: '/2026',
  },
};

export default function AnnualReport2026Page() {
  return <AnnualReport2026 />;
}
