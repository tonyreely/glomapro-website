'use client';

import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { CTAButton } from '@/components/shared/CTAButton';
import { VIDEO } from '@/lib/constants';

export function VideoQuote() {
  return (
    <section className="pb-6">
      <div className="max-w-[1290px] mx-auto px-4">
        <ScrollReveal>
          <div className="mx-auto max-w-[940px] aspect-video rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src={VIDEO.embedUrl}
              title="GlomaPro"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <h6 className="text-center text-xl font-bold text-dark-alt mt-8 mb-6 font-[family-name:var(--font-heading)]">{VIDEO.quote}</h6>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <div className="text-center"><CTAButton /></div>
        </ScrollReveal>
      </div>
    </section>
  );
}
