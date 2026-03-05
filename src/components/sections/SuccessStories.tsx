'use client';

import { SectionHeading } from '@/components/shared/SectionHeading';
import { CTAButton } from '@/components/shared/CTAButton';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { SUCCESS } from '@/lib/constants';

export function SuccessStories() {
  return (
    <section className="py-20">
      <div className="max-w-[1290px] mx-auto px-4 text-center">
        <SectionHeading
          title={SUCCESS.heading}
          subtitle={SUCCESS.subtitle}
        />
        <ScrollReveal delay={0.2}>
          <CTAButton />
        </ScrollReveal>
      </div>
    </section>
  );
}
