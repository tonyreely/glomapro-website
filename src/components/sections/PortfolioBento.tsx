'use client';

import { PORTFOLIO_HEADING, PORTFOLIO_CLIENTS } from '@/lib/constants';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { CTAButton } from '@/components/shared/CTAButton';
import { FocusRail } from '@/components/ui/focus-rail';
import type { FocusRailItem } from '@/components/ui/focus-rail';

const railItems: FocusRailItem[] = PORTFOLIO_CLIENTS.map((client, i) => ({
  id: i,
  title: client.name,
  description: client.description,
  meta: client.meta,
  imageSrc: client.imageSrc,
  videoSrc: client.videoSrc,
}));

export function PortfolioBento() {
  return (
    <section id="portfolio" className="pt-8 pb-8 bg-white">
      <div className="max-w-[1290px] mx-auto px-4">
        <SectionHeading
          title={PORTFOLIO_HEADING.title}
          titleClassName="text-5xl md:text-[56px]"
          className="mb-6"
        />

        <ScrollReveal delay={0.2}>
          <div className="mt-4">
            <FocusRail
              items={railItems}
              autoPlay={true}
              interval={4000}
              loop={true}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="text-center mt-2">
            <CTAButton />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
