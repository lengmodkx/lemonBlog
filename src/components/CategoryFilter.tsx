'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import RubberSegment from '@/components/reactbits/RubberSegment';
import { useIsDarkTheme } from '@/lib/use-theme';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory?: string;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
}: CategoryFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isDark = useIsDarkTheme();

  const updateFilter = (category?: string) => {
    const params = new URLSearchParams(searchParams);
    if (category) {
      params.set('cat', category);
    } else {
      params.delete('cat');
    }
    const qs = params.toString();
    router.push(qs ? `/blog?${qs}` : '/blog');
  };

  const items = [
    { value: '__all__', label: 'All' },
    ...categories.map((cat) => ({ value: cat, label: cat })),
  ];

  const activeValue = selectedCategory && categories.includes(selectedCategory)
    ? selectedCategory
    : '__all__';

  return (
    <div className="mb-8 overflow-x-auto pb-1">
      <RubberSegment
        items={items}
        value={activeValue}
        onChange={(val) => updateFilter(val === '__all__' ? undefined : val)}
        trackColor={isDark ? '#121114' : '#eae4da'}
        thumbColor={isDark ? '#d8bf9d' : '#8a5b30'}
        textColor={isDark ? '#948e84' : '#756e63'}
        activeTextColor={isDark ? '#1c150d' : '#fffaf2'}
        size="sm"
        radius={999}
        inset={4}
        equalSlots={false}
        aria-label="筛选文章分类"
      />
    </div>
  );
}
