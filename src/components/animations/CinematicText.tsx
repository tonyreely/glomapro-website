'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface CinematicTextProps {
  lines: string[];
  className?: string;
  delay?: number;
  charDelay?: number;
}

export function CinematicText({
  lines,
  className = '',
  delay = 0.5,
  charDelay = 0.04,
}: CinematicTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Split into character spans
    el.innerHTML = '';
    const chars: HTMLSpanElement[] = [];

    lines.forEach((line, lineIdx) => {
      if (lineIdx > 0) {
        el.appendChild(document.createElement('br'));
      }
      for (let i = 0; i < line.length; i++) {
        const span = document.createElement('span');
        span.className = 'inline-block';
        span.textContent = line[i] === ' ' ? '\u00A0' : line[i];
        el.appendChild(span);
        chars.push(span);
      }
    });

    // Animate with GSAP
    const tl = gsap.timeline({ delay });
    tl.from(chars, {
      opacity: 0,
      filter: 'blur(12px)',
      y: '40%',
      scale: 1.1,
      duration: 0.6,
      ease: 'power4.out',
      stagger: charDelay,
    });

    return () => {
      tl.kill();
    };
  }, [lines, delay, charDelay]);

  // Render fallback text for SSR, then GSAP takes over
  return (
    <span ref={containerRef} className={className}>
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {line}
        </span>
      ))}
    </span>
  );
}
