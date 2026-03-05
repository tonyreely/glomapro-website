'use client';

import { motion } from 'motion/react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { CTAButton } from '@/components/shared/CTAButton';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { WORK_HEADING, WORK_STEPS } from '@/lib/constants';

const stepVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.2,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
};

export function HowToWork() {
  return (
    <section id="workflow" className="py-20 bg-blue-white">
      <div className="max-w-[1290px] mx-auto px-4">
        <SectionHeading
          title={WORK_HEADING.title}
          subtitle={WORK_HEADING.subtitle}
        />

        <div className="relative max-w-[700px] mx-auto mt-12">
          {/* Vertical line */}
          <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-accent-fresh" />

          {WORK_STEPS.map((step, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stepVariants}
              className="relative flex gap-6 mb-10 last:mb-0"
            >
              {/* Number circle */}
              <div className="w-12 h-12 rounded-full gradient-btn flex items-center justify-center text-white font-bold text-lg shrink-0 z-10 shadow-lg">
                {i + 1}
              </div>

              {/* Card */}
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 flex-1 hover:shadow-lg transition-shadow duration-300">
                <h4 className="font-[family-name:var(--font-heading)] text-lg font-bold text-title mb-2">
                  {step.title}
                </h4>
                <p className="text-body text-[15px] leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-12">
            <CTAButton />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
