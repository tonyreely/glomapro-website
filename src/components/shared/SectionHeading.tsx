'use client';

import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  titleClassName?: string;
  align?: 'center' | 'left';
}

export function SectionHeading({
  title,
  subtitle,
  className,
  titleClassName,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={cn('max-w-[780px] mx-auto mb-12', align === 'center' ? 'text-center' : 'text-left', className)}>
      <h2
        className={cn(
          'font-[family-name:var(--font-heading)] text-4xl md:text-[48px] leading-tight font-bold text-title tracking-[-0.5px]',
          titleClassName
        )}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p className="mt-4 text-lg text-body leading-relaxed">{subtitle}</p>
      )}
    </ScrollReveal>
  );
}
