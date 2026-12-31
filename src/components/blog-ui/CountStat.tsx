'use client';

import CountUp from '@/components/reactbits/CountUp';

interface CountStatProps {
  to: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

export default function CountStat({
  to,
  decimals = 0,
  suffix = '',
  className = '',
}: CountStatProps) {
  return (
    <span className={`tabular-nums ${className}`}>
      <CountUp to={to} from={0} decimals={decimals} duration={0.9} trigger="view" />
      {suffix}
    </span>
  );
}
