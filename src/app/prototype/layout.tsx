import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Ember Orange · 设计原型',
  description: 'Lemon Blog 的 Ember Orange 动态编辑风首页原型。',
};

export default function PrototypeLayout({ children }: { children: ReactNode }) {
  return children;
}
