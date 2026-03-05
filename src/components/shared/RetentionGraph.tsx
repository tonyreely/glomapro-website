'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { READERS } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

const W = 480;
const H = 260;
const NODES = [
  { x: 60, redY: 60, cyanY: 60 },
  { x: 180, redY: 120, cyanY: 70 },
  { x: 300, redY: 180, cyanY: 75 },
  { x: 420, redY: 220, cyanY: 70 },
];

function buildPath(nodes: typeof NODES, key: 'redY' | 'cyanY') {
  return nodes
    .map((n, i) => `${i === 0 ? 'M' : 'L'} ${n.x} ${n[key]}`)
    .join(' ');
}

export function RetentionGraph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const redRef = useRef<SVGPathElement>(null);
  const cyanRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const red = redRef.current;
      const cyan = cyanRef.current;
      if (!red || !cyan) return;

      [red, cyan].forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      tl.to([red, cyan], {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: 'power2.inOut',
        stagger: 0.2,
      });

      tl.from(
        '.retention-node',
        {
          scale: 0,
          opacity: 0,
          duration: 0.4,
          stagger: 0.15,
          ease: 'back.out(2)',
        },
        '-=0.8'
      );

      tl.from(
        '.retention-label',
        {
          opacity: 0,
          y: 10,
          duration: 0.4,
          stagger: 0.15,
          ease: 'power2.out',
        },
        '-=0.6'
      );
    },
    { scope: svgRef }
  );

  return (
    <div className="w-full max-w-[520px] mx-auto">
      <div className="flex items-center gap-6 mb-4 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-red-500 rounded" />
          <span className="text-xs text-body">{READERS.legendRed}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-secondary rounded" />
          <span className="text-xs text-body">{READERS.legendCyan}</span>
        </div>
      </div>

      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {/* Red path (drops) */}
        <path
          ref={redRef}
          d={buildPath(NODES, 'redY')}
          fill="none"
          stroke="#ef4444"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Cyan path (stays flat) */}
        <path
          ref={cyanRef}
          d={buildPath(NODES, 'cyanY')}
          fill="none"
          stroke="#0caeff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Nodes */}
        {NODES.map((n, i) => (
          <g key={i}>
            <circle
              className="retention-node"
              cx={n.x}
              cy={n.redY}
              r="5"
              fill="white"
              stroke="#ef4444"
              strokeWidth="2"
              style={{ transformOrigin: `${n.x}px ${n.redY}px` }}
            />
            <circle
              className="retention-node"
              cx={n.x}
              cy={n.cyanY}
              r="5"
              fill="white"
              stroke="#0caeff"
              strokeWidth="2"
              style={{ transformOrigin: `${n.x}px ${n.cyanY}px` }}
            />
            <text
              className="retention-label"
              x={n.x}
              y={H - 10}
              textAnchor="middle"
              fill="#7A7A7A"
              fontSize="11"
              fontFamily="var(--font-body)"
            >
              {READERS.nodeLabels[i]}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
