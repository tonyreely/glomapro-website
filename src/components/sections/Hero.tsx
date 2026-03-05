'use client';

import { motion } from 'motion/react';
import { CinematicText } from '@/components/animations/CinematicText';
import { CTAButton } from '@/components/shared/CTAButton';
import { HERO } from '@/lib/constants';

function HeroBackground() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-[60%] pointer-events-none z-0">
      <svg className="absolute bottom-0 left-0 w-full h-full" viewBox="0 0 2560 1536" preserveAspectRatio="xMidYMax slice">
        <defs>
          <radialGradient id="cg1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(12,174,255,0.30)" />
            <stop offset="30%" stopColor="rgba(0,222,255,0.18)" />
            <stop offset="60%" stopColor="rgba(11,246,220,0.10)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <radialGradient id="cg2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0,80,255,0.25)" />
            <stop offset="35%" stopColor="rgba(12,174,255,0.15)" />
            <stop offset="65%" stopColor="rgba(0,222,255,0.06)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <radialGradient id="cg3" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor="rgba(11,246,220,0.25)" />
            <stop offset="25%" stopColor="rgba(0,222,255,0.18)" />
            <stop offset="50%" stopColor="rgba(12,174,255,0.10)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <radialGradient id="wg" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.20)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        <ellipse cx="1050" cy="1350" rx="650" ry="600" fill="url(#cg1)" />
        <ellipse cx="1500" cy="1380" rx="600" ry="560" fill="url(#cg2)" />
        <ellipse cx="1280" cy="1300" rx="500" ry="480" fill="url(#cg3)" />
        <ellipse cx="1280" cy="1200" rx="350" ry="320" fill="url(#wg)" />
        <path d="M 0,1380 Q 400,1150 800,1180 Q 1200,1210 1400,1080 Q 1600,950 1900,1020 Q 2200,1090 2560,980" fill="none" stroke="rgba(185,182,195,0.25)" strokeWidth="1.3" strokeDasharray="8,10" />
        <path d="M 0,1480 Q 450,1280 850,1300 Q 1200,1320 1500,1180 Q 1700,1080 2000,1150 Q 2300,1220 2560,1130" fill="none" stroke="rgba(185,182,195,0.18)" strokeWidth="1.2" strokeDasharray="7,9" />
        <ellipse cx="1280" cy="1450" rx="550" ry="500" fill="none" stroke="rgba(185,182,195,0.20)" strokeWidth="1.2" strokeDasharray="8,9" />
      </svg>
    </div>
  );
}

/* Concentric cutout circles + brand glow — anchored at bottom-center,
   height capped so they only reach up to the description line. */
function HeroCutoutCircles() {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 pointer-events-none z-[1]"
      /* Height = bottom padding (320px) + CTA area + description ≈ 480px.
         This clips the circles so they don't bleed into the headline. */
      style={{ height: '480px' }}
    >
      {/* Layer 1: Soft brand glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 560px 320px at 50% 100%, rgba(12,174,255,0.14) 0%, rgba(0,80,255,0.07) 40%, rgba(0,222,255,0.02) 70%, transparent 100%)',
        }}
      />
      {/* Layer 2: Outer concentric circle — soft fade out edge */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 500px 280px at 50% 100%, rgba(232,236,244,0.35) 0%, rgba(232,236,244,0.25) 60%, rgba(232,236,244,0.08) 85%, transparent 100%)',
        }}
      />
      {/* Layer 3: Inner concentric circle — slightly darker, gentle edge */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 320px 180px at 50% 100%, rgba(222,228,240,0.45) 0%, rgba(222,228,240,0.3) 65%, rgba(222,228,240,0.08) 90%, transparent 100%)',
        }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative bg-blue-white pt-[140px] pb-[320px] overflow-hidden max-md:pt-[100px] max-md:pb-[220px]">
      <HeroBackground />
      <HeroCutoutCircles />
      <div className="relative z-10 max-w-[780px] mx-auto text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[22px] font-semibold tracking-[1.5px] text-primary mb-2 font-[family-name:var(--font-subtitle)] uppercase max-md:text-sm"
        >
          {HERO.subtitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="font-[family-name:var(--font-heading)] text-[58px] leading-[66px] font-bold tracking-[-1.5px] text-title max-lg:text-[44px] max-lg:leading-[52px] max-md:text-[32px] max-md:leading-[40px]"
        >
          <strong className="block text-[72px] leading-[80px] font-bold max-lg:text-[56px] max-lg:leading-[64px] max-md:text-[40px] max-md:leading-[48px]">
            {HERO.titleMain}
          </strong>
          <CinematicText
            lines={[...HERO.titleLines]}
            className="text-primary"
            delay={0.3}
            charDelay={0.02}
          />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="text-[21px] font-medium text-[#3A3A40] mt-6 mb-5 font-[family-name:var(--font-body)] max-md:text-base"
        >
          {HERO.description}
          <br />
          {HERO.descriptionLine2}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.4 }}
        >
          <CTAButton />
        </motion.div>
      </div>
    </section>
  );
}
