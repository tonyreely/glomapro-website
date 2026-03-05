'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { FAQ_ITEMS } from '@/lib/constants';

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 px-1 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-[family-name:var(--font-heading)] text-lg font-semibold text-title pr-8 group-hover:text-primary transition-colors">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-8 h-8 rounded-full gradient-btn text-white flex items-center justify-center shrink-0 text-xl leading-none"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] as const }}
            className="overflow-hidden"
          >
            <p className="pb-5 px-1 text-body leading-relaxed text-[15px] whitespace-pre-line">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="pt-8 pb-20 bg-blue-white">
      <div className="max-w-[1290px] mx-auto px-4">
        <SectionHeading title="Întrebări Frecvente" />

        <ScrollReveal>
          <div className="max-w-[800px] mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={i}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
