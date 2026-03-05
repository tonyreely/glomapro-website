'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { CLIENT_LOGOS } from '@/lib/constants';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import 'swiper/css';
import 'swiper/css/navigation';

export function ClientLogos() {
  return (
    <section className="pt-2 pb-4">
      <div className="max-w-[1290px] mx-auto px-4">
        <ScrollReveal>
          <h3 className="text-center text-[26px] font-extrabold text-title mb-8 font-[family-name:var(--font-body)]">Branduri care ne-au ales</h3>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <Swiper
            modules={[Navigation]}
            slidesPerView={2}
            spaceBetween={15}
            navigation
            breakpoints={{
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 4, spaceBetween: 30 },
            }}
          >
            {CLIENT_LOGOS.map((logo, i) => (
              <SwiperSlide key={i}>
                <div className="bg-white border border-gray-200 rounded-2xl h-[160px] flex items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all relative overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#B6DFFF] to-[#8CCFFF]" />
                  <Image src={logo.src} alt={logo.alt} width={logo.wide ? 240 : 170} height={96} className="object-contain max-h-[96px] grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </ScrollReveal>
      </div>
    </section>
  );
}
