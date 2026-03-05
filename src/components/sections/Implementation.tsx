'use client';

import { motion } from 'motion/react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { CTAButton } from '@/components/shared/CTAButton';
import { IMPLEMENTATION } from '@/lib/constants';

/* ── Step Illustrations ── */
function DataIllustration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="18" width="60" height="84" rx="8" fill="#EBF2FF" stroke="#0050FF" strokeWidth="2" />
      <rect x="45" y="10" width="30" height="16" rx="4" fill="#0050FF" />
      <circle cx="60" cy="18" r="3" fill="white" />
      <rect x="42" y="40" width="36" height="4" rx="2" fill="#0050FF" opacity="0.3" />
      <rect x="42" y="52" width="28" height="4" rx="2" fill="#0050FF" opacity="0.3" />
      <rect x="42" y="64" width="32" height="4" rx="2" fill="#0050FF" opacity="0.3" />
      <circle cx="42" cy="78" r="4" fill="#0050FF" opacity="0.15" />
      <path d="M40 78L41.5 79.5L44 77" stroke="#0050FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="50" y="76" width="24" height="4" rx="2" fill="#0050FF" opacity="0.3" />
      <circle cx="92" cy="32" r="16" fill="#0050FF" opacity="0.08" />
      <path d="M85 38V32L89 35L93 28L97 33" stroke="#0050FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AuditIllustration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="24" width="64" height="72" rx="8" fill="#EBF2FF" stroke="#0050FF" strokeWidth="2" />
      <rect x="32" y="68" width="10" height="16" rx="2" fill="#0050FF" opacity="0.25" />
      <rect x="46" y="56" width="10" height="28" rx="2" fill="#0050FF" opacity="0.45" />
      <rect x="60" y="44" width="10" height="40" rx="2" fill="#0050FF" opacity="0.7" />
      <path d="M37 62L51 50L65 38" stroke="#0050FF" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 3" />
      <circle cx="88" cy="52" r="18" fill="white" stroke="#0050FF" strokeWidth="2.5" />
      <circle cx="88" cy="52" r="11" fill="#EBF2FF" />
      <line x1="101" y1="65" x2="110" y2="74" stroke="#0050FF" strokeWidth="3" strokeLinecap="round" />
      <path d="M83 52L87 56L93 48" stroke="#0050FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProductionIllustration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="28" width="68" height="48" rx="8" fill="#EBF2FF" stroke="#0050FF" strokeWidth="2" />
      <circle cx="52" cy="52" r="14" fill="#0050FF" opacity="0.15" />
      <path d="M48 44L62 52L48 60V44Z" fill="#0050FF" />
      <rect x="76" y="22" width="28" height="20" rx="4" fill="white" stroke="#0050FF" strokeWidth="1.5" />
      <circle cx="84" cy="30" r="3" fill="#0050FF" opacity="0.3" />
      <path d="M80 38L86 32L90 35L100 28" stroke="#0050FF" strokeWidth="1" strokeLinecap="round" />
      <rect x="76" y="48" width="28" height="16" rx="4" fill="white" stroke="#0050FF" strokeWidth="1.5" />
      <rect x="80" y="53" width="18" height="2" rx="1" fill="#0050FF" opacity="0.3" />
      <rect x="80" y="58" width="12" height="2" rx="1" fill="#0050FF" opacity="0.3" />
      <circle cx="40" cy="90" r="14" fill="white" stroke="#0050FF" strokeWidth="1.5" />
      <circle cx="40" cy="90" r="9" stroke="#0050FF" strokeWidth="1" opacity="0.4" />
      <circle cx="40" cy="90" r="4" fill="#0050FF" />
      <rect x="62" y="82" width="36" height="16" rx="4" fill="#0050FF" opacity="0.08" />
      <rect x="66" y="88" width="16" height="3" rx="1.5" fill="#0050FF" opacity="0.4" />
    </svg>
  );
}

function ScalingIllustration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="20" width="88" height="64" rx="10" fill="#EBF2FF" stroke="#0050FF" strokeWidth="2" />
      <line x1="28" y1="38" x2="92" y2="38" stroke="#0050FF" opacity="0.07" strokeWidth="1" />
      <line x1="28" y1="52" x2="92" y2="52" stroke="#0050FF" opacity="0.07" strokeWidth="1" />
      <line x1="28" y1="66" x2="92" y2="66" stroke="#0050FF" opacity="0.07" strokeWidth="1" />
      <rect x="30" y="58" width="10" height="16" rx="3" fill="#0050FF" opacity="0.15" />
      <rect x="46" y="46" width="10" height="28" rx="3" fill="#0050FF" opacity="0.3" />
      <rect x="62" y="34" width="10" height="40" rx="3" fill="#0050FF" opacity="0.5" />
      <rect x="78" y="24" width="10" height="50" rx="3" fill="#0050FF" opacity="0.7" />
      <path d="M100 18L106 8L112 18" stroke="#0050FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="106" y1="8" x2="106" y2="30" stroke="#0050FF" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="24" y="92" width="72" height="20" rx="10" fill="white" stroke="#0050FF" strokeWidth="1.5" />
      <circle cx="38" cy="102" r="5" fill="#0050FF" opacity="0.12" />
      <path d="M36 102L37.5 103.5L40 100" stroke="#0050FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="48" y="99" width="28" height="3" rx="1.5" fill="#0050FF" opacity="0.25" />
      <rect x="48" y="104" width="18" height="2" rx="1" fill="#0050FF" opacity="0.12" />
    </svg>
  );
}

const illustrations = [DataIllustration, AuditIllustration, ProductionIllustration, ScalingIllustration];

/* ── Premium Step Card ── */
function StepCard({ step, Illustration }: {
  step: typeof IMPLEMENTATION.steps[number];
  Illustration: React.FC;
}) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="group relative"
    >
      {/* Gradient glow behind card — appears on hover */}
      <div className="absolute -inset-[1px] rounded-[20px] bg-gradient-to-br from-[#0050FF]/20 via-[#0caeff]/15 to-[#00deff]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />

      {/* Card body */}
      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/60 shadow-[0_4px_24px_rgba(0,80,255,0.06)] group-hover:shadow-[0_20px_60px_rgba(0,80,255,0.12)] transition-all duration-500">
        {/* Illustration */}
        <div className="flex justify-center mb-5">
          <div className="w-[100px] h-[100px] rounded-2xl bg-gradient-to-br from-[#0050FF]/5 to-[#0caeff]/5 flex items-center justify-center">
            <Illustration />
          </div>
        </div>

        {/* Badge + Title */}
        <div className="text-center mb-3">
          <span className="inline-block gradient-btn text-white text-xs font-bold px-4 py-1.5 rounded-full mb-2 tracking-wide uppercase">
            {step.number}
          </span>
          <h4 className="font-[family-name:var(--font-heading)] text-base md:text-lg font-bold text-title tracking-tight">
            {step.title}
          </h4>
        </div>

        {/* Description */}
        <p className="text-body text-sm leading-relaxed text-center mb-3">
          {step.description}
        </p>

        {/* Time investment */}
        <p className="text-center text-sm font-bold text-primary">
          {step.timeInvestment}
        </p>
      </div>
    </motion.div>
  );
}

export function Implementation() {
  const steps = IMPLEMENTATION.steps;

  return (
    <section className="pt-8 pb-8 overflow-hidden bg-[#F9FBFF]">
      <div className="max-w-[1290px] mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-4">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-[56px] leading-tight font-bold text-title tracking-[-0.5px]">
            <span className="text-primary">4</span> Faze de Creștere
          </h2>
        </div>

        {/* ── Desktop: 2-column staggered grid ── */}
        <div className="hidden md:block relative max-w-[960px] mx-auto mt-16">
          <div className="grid grid-cols-2 gap-x-12">
            {/* Left column: Steps 1 & 3 */}
            <div className="flex flex-col gap-14">
              <ScrollReveal direction="left">
                <StepCard step={steps[0]} Illustration={illustrations[0]} />
              </ScrollReveal>
              <ScrollReveal direction="left" delay={0.3}>
                <StepCard step={steps[2]} Illustration={illustrations[2]} />
              </ScrollReveal>
            </div>

            {/* Right column: Steps 2 & 4, offset down */}
            <div className="flex flex-col gap-14 pt-[200px]">
              <ScrollReveal direction="right" delay={0.15}>
                <StepCard step={steps[1]} Illustration={illustrations[1]} />
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.45}>
                <StepCard step={steps[3]} Illustration={illustrations[3]} />
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* ── Mobile: stacked ── */}
        <div className="md:hidden max-w-[960px] mx-auto mt-10 flex flex-col gap-8">
          {steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <StepCard step={step} Illustration={illustrations[i]} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-14">
            <CTAButton />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
