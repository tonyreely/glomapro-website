'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { TESTIMONIALS } from '@/lib/constants';
import 'swiper/css';

function QuoteIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="37" height="29" viewBox="0 0 37 29" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M33.335 15.5L24.5 15.5C23.7 15.5 22.94 15.18 22.38 14.62C21.82 14.06 21.5 13.3 21.5 12.5L21.5 3.5C21.5 2.7 21.82 1.94 22.38 1.38C22.94 0.82 23.7 0.5 24.5 0.5L33.5 0.5C34.3 0.5 35.06 0.82 35.62 1.38C36.18 1.94 36.5 2.7 36.5 3.5L36.5 13.48C36.5 16.19 35.83 18.86 34.55 21.26C33.26 23.65 31.41 25.69 29.15 27.2L26.47 29L24.82 26.51L27.5 24.71C29.06 23.66 30.38 22.31 31.39 20.72C32.39 19.13 33.06 17.36 33.335 15.5ZM12.335 15.5L3.5 15.5C2.7 15.5 1.94 15.18 1.38 14.62C0.82 14.06 0.5 13.3 0.5 12.5L0.5 3.5C0.5 2.7 0.82 1.94 1.38 1.38C1.94 0.82 2.7 0.5 3.5 0.5L12.5 0.5C13.3 0.5 14.06 0.82 14.62 1.38C15.18 1.94 15.5 2.7 15.5 3.5L15.5 13.48C15.5 16.19 14.83 18.86 13.55 21.26C12.26 23.65 10.41 25.69 8.15 27.2L5.45 29L3.82 26.51L6.5 24.71C8.06 23.66 9.38 22.31 10.39 20.72C11.39 19.13 12.06 17.36 12.335 15.5Z" fill="#0caeff" />
    </svg>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative -mt-[220px] px-2.5 pb-20 z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        <div className="max-w-[1290px] mx-auto">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={15}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            speed={3000}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
          >
            {TESTIMONIALS.map((t, i) => (
              <SwiperSlide key={i}>
                <motion.div
                  whileHover={{ boxShadow: '0 4px 24px rgba(12,174,255,0.18)' }}
                  transition={{ duration: 0.3 }}
                  className="bg-white border border-[#0caeff] rounded-2xl p-[30px_28px_28px] flex flex-col h-full shadow-md hover:shadow-lg"
                >
                  <div className="mb-4"><QuoteIcon /></div>
                  <p className="font-[family-name:var(--font-heading)] text-base leading-[26px] font-medium text-dark-alt2 mb-5 flex-1">{t.text}</p>
                  <div className="flex flex-col items-center gap-2 mt-auto pt-4">
                    <Image src={t.avatar} alt={t.name} width={60} height={60} unoptimized className="rounded-full object-cover bg-gray-200" />
                    <span className="text-lg text-[#383838] font-bold font-[family-name:var(--font-heading)]">{t.name}</span>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </motion.div>
    </section>
  );
}
