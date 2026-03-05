'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { CTAButton } from '@/components/shared/CTAButton';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { PROVEN } from '@/lib/constants';

/* ── CountUp Number ── */
function CountUpNumber({ target = 30000, duration = 2000 }: { target?: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  const formatNumber = useCallback((n: number) => {
    return n.toLocaleString('ro-RO');
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) setHasStarted(true);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    const startTime = performance.now();
    let raf: number;
    const animate = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setCount(Math.floor(eased * target));
      if (p < 1) raf = requestAnimationFrame(animate);
      else setCount(target);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [hasStarted, target, duration]);

  return (
    <span ref={ref} className="text-primary">
      {formatNumber(count)}€
    </span>
  );
}

/* ── Winner index (0-based, near bottom-right) ── */
const WINNER_INDEX = 87;

/* ── 100-Dot Grid Visualization ── */
function TestGrid() {
  const [isVisible, setIsVisible] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={gridRef}
      className="relative max-w-[780px] mx-auto mt-12 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10"
    >
      {/* Top label */}
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-6 text-center">
        100 Reclame Video Testate
      </p>

      {/* Grid */}
      <div className="grid grid-cols-10 gap-2 md:gap-3 justify-items-center">
        {Array.from({ length: 100 }).map((_, i) => {
          const isWinner = i === WINNER_INDEX;

          return (
            <div key={i} className="relative flex justify-center">
              {isWinner ? (
                <>
                  {/* Blue dot */}
                  <div
                    data-winner-dot
                    className="relative w-4 h-4 md:w-5 md:h-5 z-10"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'scale(1.5)' : 'scale(0)',
                      transition: `all 0.4s cubic-bezier(0.34,1.56,0.64,1) ${isVisible ? (i * 15) : 0}ms`,
                    }}
                  >
                    <span className="absolute inset-0 rounded-full bg-primary/40 animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
                    <span className="absolute inset-0 rounded-full bg-primary opacity-100 shadow-[0_0_20px_rgba(0,80,255,0.6),0_0_40px_rgba(0,80,255,0.3)]" />
                  </div>

                  {/* Tooltip label — dead-center above the dot */}
                  <div
                    className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-max whitespace-nowrap z-20 pointer-events-none"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transition: 'opacity 0.6s ease-out 1.8s',
                    }}
                  >
                    <div className="relative bg-white rounded-xl shadow-lg shadow-primary/10 border border-primary/10 px-4 py-2.5 text-center">
                      <span className="block text-base md:text-xl font-bold text-primary font-[family-name:var(--font-heading)] leading-none">
                        +30.000€
                      </span>
                      <span className="block text-[9px] md:text-xs text-gray-500 mt-1 font-medium">
                        Reclama Câștigătoare
                      </span>
                      {/* Straight vertical dashed line down to the dot */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 h-4 border-l-2 border-dashed border-primary/50" />
                    </div>
                  </div>
                </>
              ) : (
                <div
                  className="w-2.5 h-2.5 md:w-3 md:h-3 bg-gray-200 rounded-full transition-all"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'scale(1)' : 'scale(0)',
                    transition: `all 0.4s cubic-bezier(0.34,1.56,0.64,1) ${isVisible ? (i * 15) : 0}ms`,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Autoplay Video Card (9:16) ── */
function VideoCard({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !videoRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      data-video-target
      className="w-full max-w-[280px] mx-auto rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,80,255,0.15),0_0_60px_rgba(0,80,255,0.08)] ring-2 ring-primary/20"
      style={{ aspectRatio: '9/16' }}
    >
      <video
        ref={videoRef}
        src={src}
        preload="auto"
        muted
        loop
        playsInline
        className="h-full w-full object-cover"
      />
    </div>
  );
}

/* ── Glowing Connector Line (dot → video) ── */
function ConnectorLine({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const [path, setPath] = useState('');
  const [svgStyle, setSvgStyle] = useState<React.CSSProperties>({ display: 'none' });

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const dot = container.querySelector('[data-winner-dot]');
    const video = container.querySelector('[data-video-target]');
    if (!dot || !video) return;

    const cRect = container.getBoundingClientRect();
    const dRect = dot.getBoundingClientRect();
    const vRect = video.getBoundingClientRect();

    // Dot center relative to container
    const dotX = dRect.left + dRect.width / 2 - cRect.left;
    const dotY = dRect.top + dRect.height / 2 - cRect.top;

    // Video top-center relative to container
    const vidX = vRect.left + vRect.width / 2 - cRect.left;
    const vidY = vRect.top - cRect.top;

    // Smooth bezier: start at dot, curve down, land at video top
    const midY = dotY + (vidY - dotY) * 0.5;
    const bezier = `M ${dotX} ${dotY} C ${dotX} ${midY}, ${vidX} ${midY}, ${vidX} ${vidY}`;

    setPath(bezier);
    setSvgStyle({
      position: 'absolute',
      top: 0,
      left: 0,
      width: cRect.width,
      height: cRect.height,
      pointerEvents: 'none',
      zIndex: 5,
    });
  }, [containerRef]);

  useEffect(() => {
    // Initial measure after render + small delay for layout
    const timer = setTimeout(measure, 500);

    const handleResize = () => measure();
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [measure]);

  // Re-measure periodically for first few seconds (animations settling)
  useEffect(() => {
    const timers = [1000, 2000, 3000].map((ms) => setTimeout(measure, ms));
    return () => timers.forEach(clearTimeout);
  }, [measure]);

  if (!path) return null;

  return (
    <svg style={svgStyle} fill="none">
      <defs>
        <filter id="glowLine">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Glow layer */}
      <path
        d={path}
        stroke="rgba(0,80,255,0.25)"
        strokeWidth="6"
        strokeLinecap="round"
        filter="url(#glowLine)"
      />
      {/* Main dashed line */}
      <path
        d={path}
        stroke="rgba(0,80,255,0.5)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="8 5"
      />
    </svg>
  );
}

/* ── Main Section ── */
export function ProvenSystem() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section id="case-studies" className="pt-8 pb-20">
      <div className="max-w-[1290px] mx-auto px-4 text-center">
        <ScrollReveal className="max-w-[780px] mx-auto mb-0 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-[48px] leading-tight font-bold text-title tracking-[-0.5px]">
            <CountUpNumber target={30000} duration={2000} /> dintr-un singur video.
          </h2>
          {PROVEN.subtitle && (
            <p className="mt-4 text-lg text-body leading-relaxed">{PROVEN.subtitle}</p>
          )}
        </ScrollReveal>

        {/* Relative wrapper for the connector line */}
        <div ref={sectionRef} className="relative">
          {/* Glowing connector SVG */}
          <ConnectorLine containerRef={sectionRef} />

          {/* 100-dot grid visualization */}
          <TestGrid />

          {/* Video + Copy — 2 columns */}
          <div className="max-w-[780px] mx-auto mt-16 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-12 items-center">
            {/* Left: 9:16 Video */}
            <ScrollReveal>
              <VideoCard src="/videos/idicel.mp4" />
            </ScrollReveal>

            {/* Right: Copy */}
            <ScrollReveal delay={0.15} className="text-left">
              <p className="text-[17px] leading-relaxed text-gray-700">
                <strong className="text-title font-[family-name:var(--font-heading)]">Oricine poate promite rezultate.</strong><br />Puțini le pot demonstra.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-gray-700">
                Un singur video creat de noi pentru <strong className="text-title">Răzvan Idicel</strong> a generat peste <span className="text-primary font-bold">30.000€</span> în vânzări într-o singură lună.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-gray-700">
                Dar acel video nu a fost singurul testat.<br />A fost unul din peste 100 create și testate.<br />Acela a fost câștigătorul.
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-gray-700 font-semibold text-title">
                Volum. Testare. Date.<br />Nu presupuneri.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-gray-500">
                Acesta este exact principiul fundamental din marketing pe care îl folosim la Gloma Pro: Rezultatele mari vin din identificarea variantelor care funcționează cel mai bine, nu din încercarea de a crea perfecțiunea din prima.
              </p>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal delay={0.2} className="mt-12">
          <CTAButton />
        </ScrollReveal>

        {/* ── Collaboration Steps ── */}
        <div className="mt-24">
          <ScrollReveal className="max-w-[780px] mx-auto mb-12 text-center">
            <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-[48px] leading-tight font-bold text-title tracking-[-0.5px]">
              Află cum poți colabora cu noi
            </h2>
            <p className="mt-4 text-lg text-body leading-relaxed">
              Din cauza volumului mare de cereri, suntem nevoiți să fim extrem de selectivi. De aceea, alegem doar afacerile cu cel mai mare potențial de succes.
            </p>
          </ScrollReveal>

          <div className="max-w-[900px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: 'PASUL 1',
                title: 'Completează formularul',
                description: 'Lasă-ne câteva date esențiale despre afacerea ta ca să înțelegem unde pierzi bani.',
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                  </svg>
                ),
              },
              {
                step: 'PASUL 2',
                title: 'Discuția inițială',
                description: 'Te vom suna pentru o scurtă discuție. Vrem să vedem dacă ne potrivim și dacă are sens să mergem mai departe.',
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                    <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
                  </svg>
                ),
              },
              {
                step: 'PASUL 3',
                title: 'Sesiunea de strategie',
                description: 'Construim un plan clar pentru a-ți îmbunătăți performanța actuală. La final, decidem dacă putem lucra împreună.',
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                ),
              },
            ].map((card, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 md:p-10 shadow-md border border-gray-100 text-center h-full flex flex-col">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-5">
                    {card.icon}
                  </div>
                  <span className="inline-block gradient-btn text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4">
                    {card.step}
                  </span>
                  <h4 className="font-[family-name:var(--font-heading)] text-xl font-bold text-title mb-3 min-h-[56px] flex items-center justify-center">
                    {card.title}
                  </h4>
                  <p className="text-body text-[16px] leading-relaxed mt-auto">
                    {card.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
