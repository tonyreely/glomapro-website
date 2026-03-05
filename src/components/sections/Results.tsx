'use client';

import { useEffect, useRef, useState } from 'react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { CTAButton } from '@/components/shared/CTAButton';
import { RESULTS } from '@/lib/constants';

/* ── Animated Underline Heading ── */
function AnimatedUnderlineHeading({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('underline-visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ScrollReveal className="max-w-[780px] mx-auto mb-8 text-center">
      <div ref={ref} className="animated-underline-heading">
        <h2
          className="font-[family-name:var(--font-heading)] text-4xl md:text-[48px] leading-tight font-bold text-title tracking-[-0.5px]"
          dangerouslySetInnerHTML={{ __html: title }}
        />
        <style jsx>{`
          .animated-underline-heading {
            display: inline-block;
            position: relative;
          }
          .animated-underline-heading :global(.results-underline-text) {
            position: relative;
            display: inline-block;
          }
          .animated-underline-heading :global(.results-underline-text)::after {
            content: '';
            position: absolute;
            left: 0;
            bottom: -4px;
            width: 100%;
            height: 4px;
            border-radius: 2px;
            background: var(--color-primary, #0050ff);
            transform: scaleX(0);
            transform-origin: left;
            transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .underline-visible :global(.results-underline-text)::after {
            transform: scaleX(1);
          }
        `}</style>
      </div>
    </ScrollReveal>
  );
}

/* ── Growth Area Chart ── */
const MONTHS = ['Luna 1', 'Luna 3', 'Luna 6', 'Luna 9', 'Luna 12'];
// Exponential-style growth curve (y values from bottom=280 to top=40)
const DATA_POINTS = [
  { x: 60, y: 260 },
  { x: 175, y: 230 },
  { x: 290, y: 180 },
  { x: 405, y: 110 },
  { x: 520, y: 45 },
];

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cpx1 = p0.x + (p1.x - p0.x) * 0.45;
    const cpx2 = p1.x - (p1.x - p0.x) * 0.45;
    d += ` C ${cpx1} ${p0.y}, ${cpx2} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function buildAreaPath(points: { x: number; y: number }[], bottom: number) {
  const line = buildSmoothPath(points);
  return `${line} L ${points[points.length - 1].x} ${bottom} L ${points[0].x} ${bottom} Z`;
}

function GrowthAreaChart() {
  const ref = useRef<SVGSVGElement>(null);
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
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const linePath = buildSmoothPath(DATA_POINTS);
  const areaPath = buildAreaPath(DATA_POINTS, 280);
  const gridYs = [60, 115, 170, 225, 280];

  return (
    <div className="w-full bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100">
      {/* Callout */}
      <div className="flex justify-end mb-4">
        <div className="text-right">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 font-[family-name:var(--font-body)]">
            Creștere a veniturilor YoY
          </p>
          <p className="text-5xl md:text-6xl font-extrabold text-primary font-[family-name:var(--font-heading)] leading-none mt-1">
            +891%
          </p>
        </div>
      </div>

      {/* SVG Chart */}
      <svg
        ref={ref}
        viewBox="0 0 580 320"
        className="w-full h-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0050ff" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#00deff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#00deff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="areaReveal">
            <rect
              x="0"
              y="0"
              width={visible ? 580 : 0}
              height="320"
              style={{
                transition: 'width 1.8s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </clipPath>
        </defs>

        {/* Grid lines */}
        {gridYs.map((y) => (
          <line
            key={y}
            x1="40"
            y1={y}
            x2="540"
            y2={y}
            stroke="#e2e8f0"
            strokeDasharray="4 4"
            strokeWidth="1"
          />
        ))}

        {/* Area fill */}
        <path
          d={areaPath}
          fill="url(#areaGradient)"
          clipPath="url(#areaReveal)"
        />

        {/* Growth curve */}
        <path
          d={linePath}
          fill="none"
          stroke="#0050ff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="growth-line"
          style={{
            strokeDasharray: 800,
            strokeDashoffset: visible ? 0 : 800,
            transition: 'stroke-dashoffset 2s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* Data points */}
        {DATA_POINTS.map((pt, i) => {
          const isLast = i === DATA_POINTS.length - 1;
          return (
            <g key={i}>
              {/* Halo on last point */}
              {isLast && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={visible ? 16 : 0}
                  fill="#0050ff"
                  opacity="0.15"
                  style={{
                    transition: 'r 0.6s ease-out 1.8s',
                  }}
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isLast ? 6 : 4}
                fill="#0050ff"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.4s ease ${0.4 + i * 0.3}s`,
                }}
              />
            </g>
          );
        })}

        {/* X-axis labels */}
        {MONTHS.map((label, i) => (
          <text
            key={label}
            x={DATA_POINTS[i].x}
            y={305}
            textAnchor="middle"
            className="fill-gray-400"
            style={{
              fontSize: '11px',
              fontFamily: 'var(--font-body)',
              opacity: visible ? 1 : 0,
              transition: `opacity 0.4s ease ${0.3 + i * 0.2}s`,
            }}
          >
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* ── Results Section ── */
export function Results() {
  return (
    <section id="results" className="pt-8 pb-8">
      <div className="max-w-[1290px] mx-auto px-4">
        <AnimatedUnderlineHeading title={RESULTS.heading} />

        {/* Growth Area Chart */}
        <ScrollReveal>
          <div className="max-w-[860px] mx-auto">
            <GrowthAreaChart />
          </div>
        </ScrollReveal>

        {/* Copy below chart */}
        <div className="max-w-[860px] mx-auto mt-12 space-y-6 text-center">
          <ScrollReveal delay={0.2}>
            <h3
              className="text-2xl font-bold text-title font-[family-name:var(--font-heading)] leading-snug"
              dangerouslySetInnerHTML={{ __html: RESULTS.copyTitle }}
            />
          </ScrollReveal>

          {RESULTS.copyParagraphs.map((p, i) => (
            <ScrollReveal key={i} delay={0.1 * (i + 1)}>
              <p className="text-gray-800 leading-relaxed text-[18px]" dangerouslySetInnerHTML={{ __html: p }} />
            </ScrollReveal>
          ))}

          <ScrollReveal delay={0.3}>
            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6 border-l-4 border-primary">
              <p className="text-dark-alt font-medium leading-relaxed" dangerouslySetInnerHTML={{ __html: RESULTS.bottomText }} />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <CTAButton />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
