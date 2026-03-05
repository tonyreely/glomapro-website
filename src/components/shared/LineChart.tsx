'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESULTS } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

const CHART_W = 560;
const CHART_H = 320;
const PADDING = 60;

export function LineChart() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const points = RESULTS.dataPoints;

  // Build SVG path from data points
  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  useGSAP(
    () => {
      const path = pathRef.current;
      if (!path) return;

      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 80%',
          end: 'bottom 60%',
          toggleActions: 'play none none none',
        },
      });

      // Animate dots
      gsap.from('.chart-dot', {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.3,
        delay: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    },
    { scope: svgRef }
  );

  const annotationColors: Record<string, string> = {
    blue: '#0050ff',
    cyan: '#0caeff',
    teal: '#0bf6dc',
  };

  return (
    <div className="w-full">
      <h4 className="text-lg font-bold text-title mb-4 font-[family-name:var(--font-heading)]">
        {RESULTS.chartTitle}
      </h4>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        className="w-full h-auto"
      >
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map((i) => {
          const y = PADDING + (i * (CHART_H - PADDING * 2)) / 4;
          return (
            <line
              key={i}
              x1={PADDING}
              y1={y}
              x2={CHART_W - PADDING}
              y2={y}
              stroke="#E5E7EB"
              strokeWidth="1"
              strokeDasharray="4,4"
            />
          );
        })}

        {/* Main line */}
        <path
          ref={pathRef}
          d={pathD}
          fill="none"
          stroke="url(#chartGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0050ff" />
            <stop offset="50%" stopColor="#0caeff" />
            <stop offset="100%" stopColor="#0bf6dc" />
          </linearGradient>
        </defs>

        {/* Data points */}
        {points.map((p, i) => (
          <g key={i} className="chart-dot" style={{ transformOrigin: `${p.x}px ${p.y}px` }}>
            <circle cx={p.x} cy={p.y} r="6" fill="white" stroke="#0050ff" strokeWidth="2.5" />
            <text
              x={p.x}
              y={p.y - 16}
              textAnchor="middle"
              fill="#26262C"
              fontSize="14"
              fontWeight="700"
              fontFamily="var(--font-heading)"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Annotations */}
      <div className="mt-6 space-y-3">
        {RESULTS.annotations.map((a, i) => (
          <div key={i} className="flex items-start gap-3">
            <div
              className="w-3 h-3 rounded-full mt-1 shrink-0"
              style={{ backgroundColor: annotationColors[a.color] }}
            />
            <p className="text-sm text-body leading-relaxed">{a.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
