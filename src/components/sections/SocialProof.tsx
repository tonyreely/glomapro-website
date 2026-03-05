'use client';

import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { CTAButton } from '@/components/shared/CTAButton';
import { SOCIAL_PROOF_HEADING } from '@/lib/constants';

export function SocialProof() {
  return (
    <section className="py-20 bg-blue-white">
      <div className="max-w-[1290px] mx-auto px-4 text-center">
        <ScrollReveal>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-[42px] leading-tight font-bold text-title tracking-[-0.5px] max-w-[700px] mx-auto">
            {SOCIAL_PROOF_HEADING}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="mt-10">
            <CTAButton />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
