'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { CTAButton } from '@/components/shared/CTAButton';

export function ComparisonGrid() {
  return (
    <section className="pt-8 pb-8 bg-blue-white">
      <div className="max-w-[1290px] mx-auto px-4">
        <div className="max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Image with Meta badge overlay */}
          <ScrollReveal>
            <div className="relative w-full max-w-[460px] mx-auto">
              <Image
                src="/images/mihai.jpg"
                alt="Mihai — Fondator Gloma Pro"
                width={460}
                height={580}
                className="w-full rounded-2xl object-cover shadow-xl"
                unoptimized
              />
              {/* Meta Business Partner badge overlay */}
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
                <Image
                  src="/images/meta-badge.jpg"
                  alt="Meta Business Partner"
                  width={180}
                  height={180}
                  className="rounded-xl shadow-lg ring-2 ring-white/80"
                  unoptimized
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Copy */}
          <ScrollReveal delay={0.15}>
            <div className="text-left">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-[40px] leading-tight font-bold text-title tracking-[-0.5px] mb-6">
                Ce se întâmplă în Sesiunea de Strategie?
              </h2>
              <p className="text-gray-600 text-[17px] leading-relaxed mb-8">
                Înainte de a bate palma, facem un audit complet, 100% gratuit.
                <br /><br />
                Ne uităm la reclamele tale, la rata de conversie și la costurile tale de achiziție. Apoi, construim o strategie de creștere predictibilă. Fără „creativitate" inutilă. Doar conversii și profit.
                <br /><br />
                La finalul discuției, ai un plan clar. Și știi exact dacă sistemul Gloma Pro este piesa care îți lipsește pentru a scala.
              </p>
              <CTAButton text="Aplică pentru Sesiunea Gratuită" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
