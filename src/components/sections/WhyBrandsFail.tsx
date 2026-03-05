'use client';

import { useEffect, useRef, useState } from 'react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { CTAButton } from '@/components/shared/CTAButton';
import { READERS } from '@/lib/constants';

/* ── Comparison Table – 2026 Card Style ── */
function ComparisonTable() {
  const { headers, rows } = READERS.comparison;
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="max-w-[780px] mx-auto">
      {/* Two-card layout */}
      <div className="grid grid-cols-2 gap-4 md:gap-6">

        {/* ── LEFT CARD: Agenție Clasică ── */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50/80 overflow-hidden">
          {/* Header */}
          <div className="px-4 py-5 md:px-6 md:py-6 text-center border-b border-gray-200">
            <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4l8 8" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-bold text-gray-500 uppercase tracking-wider font-[family-name:var(--font-heading)]">
              {headers.traditional}
            </h3>
          </div>
          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={i}
              className={`px-4 py-4 md:px-6 md:py-5 ${i < rows.length - 1 ? 'border-b border-gray-200' : ''}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(10px)',
                transition: `opacity 0.5s ease ${0.1 + i * 0.1}s, transform 0.5s ease ${0.1 + i * 0.1}s`,
              }}
            >
              <p className="text-[11px] md:text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 font-[family-name:var(--font-body)]">
                {row.label}
              </p>
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
                  <path d="M12 4L4 12M4 4l8 8" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span className="text-sm md:text-[15px] text-gray-500 font-medium font-[family-name:var(--font-body)]">
                  {row.traditional}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ── RIGHT CARD: GlomaPro ── */}
        <div className="rounded-2xl border-2 border-primary/20 bg-white overflow-hidden shadow-lg shadow-primary/5 relative">
          {/* Top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary" />
          {/* Header */}
          <div className="px-4 py-5 md:px-6 md:py-6 text-center border-b border-primary/10 bg-gradient-to-b from-primary/[0.04] to-transparent">
            <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                <path d="M13.3 4.7L6 12L2.7 8.7" stroke="#0050ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-base md:text-lg font-extrabold text-primary uppercase tracking-wider font-[family-name:var(--font-heading)]">
              {headers.glomapro}
            </h3>
          </div>
          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={i}
              className={`px-4 py-4 md:px-6 md:py-5 ${i < rows.length - 1 ? 'border-b border-primary/10' : ''}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(10px)',
                transition: `opacity 0.5s ease ${0.15 + i * 0.1}s, transform 0.5s ease ${0.15 + i * 0.1}s`,
              }}
            >
              <p className="text-[11px] md:text-xs font-semibold text-primary/60 uppercase tracking-wider mb-1 font-[family-name:var(--font-body)]">
                {row.label}
              </p>
              <div className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="shrink-0">
                  <path d="M13.3 4.7L6 12L2.7 8.7" stroke="#0050ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm md:text-[15px] font-bold text-title font-[family-name:var(--font-body)]">
                  {row.glomapro}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Section ── */
export function WhyBrandsFail() {
  return (
    <section className="pt-8 pb-8 bg-blue-white">
      <div className="max-w-[1290px] mx-auto px-4">
        {/* Centered Title */}
        <ScrollReveal>
          <div className="max-w-[960px] mx-auto text-center mb-4">
            <h2
              className="font-[family-name:var(--font-heading)] text-[28px] sm:text-4xl md:text-[48px] leading-tight font-bold text-title tracking-[-0.5px]"
              dangerouslySetInnerHTML={{ __html: READERS.heading }}
            />
          </div>
        </ScrollReveal>

        {/* Subtitle */}
        <ScrollReveal delay={0.1}>
          <p className="max-w-[780px] mx-auto text-center text-lg text-body leading-relaxed mb-12">
            {READERS.subtitle}
          </p>
        </ScrollReveal>

        {/* Comparison Table */}
        <ScrollReveal delay={0.2}>
          <ComparisonTable />
        </ScrollReveal>

        {/* Copy below table — centered, same width as table */}
        <div className="max-w-[780px] mx-auto mt-14 space-y-6 text-center">
          {/* Bullet list */}
          {READERS.bullets.map((bullet, i) => (
            <ScrollReveal key={i} delay={0.3 + i * 0.1}>
              <div className="text-center mx-auto">
                <p className="text-[17px] leading-relaxed">
                  <strong className="text-title font-[family-name:var(--font-heading)]">{bullet.bold}</strong>
                  <br />
                  <span className="text-gray-600">{bullet.text}</span>
                </p>
              </div>
            </ScrollReveal>
          ))}

          {/* Conclusion */}
          <ScrollReveal delay={0.6}>
            <p className="mt-4 text-gray-700 leading-relaxed text-[17px] mx-auto" dangerouslySetInnerHTML={{ __html: READERS.conclusion }} />
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal delay={0.7}>
            <div className="pt-4">
              <CTAButton />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
