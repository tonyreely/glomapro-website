'use client';

import { MagneticButton } from '@/components/animations/MagneticButton';
import { cn } from '@/lib/utils';
import { CTA_LINK, CTA_TEXT } from '@/lib/constants';

interface CTAButtonProps {
  href?: string;
  text?: string;
  className?: string;
}

export function CTAButton({
  href = CTA_LINK,
  text = CTA_TEXT,
  className,
}: CTAButtonProps) {
  return (
    <MagneticButton>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'inline-block gradient-btn text-white font-bold text-[17px] tracking-[0.4px] px-8 py-[17.5px] rounded-xl',
          'font-[family-name:var(--font-rubik)]',
          'transition-all duration-300 hover:gradient-btn-hover hover:-translate-y-0.5',
          'hover:shadow-[0_8px_30px_rgba(0,80,255,0.35)]',
          className
        )}
      >
        {text}
      </a>
    </MagneticButton>
  );
}
