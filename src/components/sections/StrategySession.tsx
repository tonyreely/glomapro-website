'use client';

import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { CTAButton } from '@/components/shared/CTAButton';
import { STRATEGY } from '@/lib/constants';

export function StrategySession() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#001845] via-[#0050ff] to-[#0caeff]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(12,174,255,0.3),transparent_70%)]" />

      <div className="relative z-10 max-w-[780px] mx-auto px-4 text-center">
        <ScrollReveal>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-[48px] leading-tight font-bold text-white tracking-[-0.5px]">
            {STRATEGY.heading}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="mt-6 text-white/80 text-lg leading-relaxed">
            {STRATEGY.text}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mt-10">
            <CTAButton className="!bg-white !text-primary hover:!bg-white/90 !shadow-[0_8px_30px_rgba(0,0,0,0.2)]" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
