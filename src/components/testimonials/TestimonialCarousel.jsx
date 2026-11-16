import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Play, Pause, Compass, Zap, Award } from 'lucide-react';
import testimonials from '../../data/testimonials';
import TestimonialCard from './TestimonialCard';
import SectionTitle from '../ui/SectionTitle';

const TestimonialCarousel = () => {
  // Mode: 'marquee' (automatic silky continuous glide) | 'slider' (interactive Swiper step-by-step)
  const [viewMode, setViewMode] = useState('marquee');
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);

  // Split testimonials for a dual-tier cinematic stream
  const row1 = testimonials;
  const row2 = [...testimonials.slice(3), ...testimonials.slice(0, 3)];

  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          {/* Trust Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-pharma dark:text-emerald-400 border border-emerald-500/25 mb-4 shadow-sm">
            <Award size={14} />
            <span>Peer-Reviewed & Industry Trusted</span>
          </div>

          <SectionTitle
            title="Validated by Global Researchers"
            subtitle="Explore how leading pharmaceutical scientists, biotech innovators, and structural biophysicists accelerate lead discovery with GrowMax."
          />

          {/* Interactive Controls Bar: Switch between Auto-Glide and Carousel */}
          <div className="mt-8 flex items-center justify-center gap-2 p-1.5 rounded-full bg-white/70 dark:bg-[#111C30]/80 border border-gray-200 dark:border-white/10 shadow-md backdrop-blur-md">
            <button
              onClick={() => setViewMode('marquee')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                viewMode === 'marquee'
                  ? 'bg-gradient-to-r from-pharma to-teal-600 text-white shadow-md shadow-pharma/30'
                  : 'text-muted dark:text-gray-400 hover:text-navy dark:hover:text-white'
              }`}
            >
              <Zap size={14} />
              <span>Auto-Gliding Stream</span>
            </button>

            <button
              onClick={() => setViewMode('slider')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                viewMode === 'slider'
                  ? 'bg-gradient-to-r from-pharma to-teal-600 text-white shadow-md shadow-pharma/30'
                  : 'text-muted dark:text-gray-400 hover:text-navy dark:hover:text-white'
              }`}
            >
              <Compass size={14} />
              <span>Step-by-Step Slider</span>
            </button>

            {viewMode === 'marquee' && (
              <button
                onClick={() => setIsMarqueePaused((p) => !p)}
                className="ml-1 p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-pharma dark:hover:text-emerald-400 transition-colors"
                title={isMarqueePaused ? 'Resume auto-movement' : 'Pause movement'}
                aria-label={isMarqueePaused ? 'Resume auto-movement' : 'Pause movement'}
              >
                {isMarqueePaused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── View 1: Automatic Silky Moving Marquee Stream ───────────────── */}
      {viewMode === 'marquee' && (
        <div className="mt-12 relative w-full overflow-hidden">
          {/* Left and Right Edge Gradient Masks (seamless fade in/out) */}
          <div className="absolute top-0 bottom-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#F4F8F6] dark:from-[#040813] to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#F4F8F6] dark:from-[#040813] to-transparent z-20 pointer-events-none" />

          {/* Row 1: Gliding Left */}
          <div
            className="flex gap-6 py-3 marquee-row"
            style={{
              animationPlayState: isMarqueePaused ? 'paused' : 'running',
            }}
          >
            <div className="flex gap-6 shrink-0 animate-marquee hover:[animation-play-state:paused]">
              {[...row1, ...row1].map((testimonial, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="w-[320px] sm:w-[380px] md:w-[420px] shrink-0"
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
            <div
              className="flex gap-6 shrink-0 animate-marquee hover:[animation-play-state:paused]"
              aria-hidden="true"
            >
              {[...row1, ...row1].map((testimonial, idx) => (
                <div
                  key={`r1-dup-${idx}`}
                  className="w-[320px] sm:w-[380px] md:w-[420px] shrink-0"
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Gliding Right (Opposite Direction) */}
          <div
            className="flex gap-6 py-3 mt-4 marquee-row"
            style={{
              animationPlayState: isMarqueePaused ? 'paused' : 'running',
            }}
          >
            <div className="flex gap-6 shrink-0 animate-marquee-rev hover:[animation-play-state:paused]">
              {[...row2, ...row2].map((testimonial, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="w-[320px] sm:w-[380px] md:w-[420px] shrink-0"
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
            <div
              className="flex gap-6 shrink-0 animate-marquee-rev hover:[animation-play-state:paused]"
              aria-hidden="true"
            >
              {[...row2, ...row2].map((testimonial, idx) => (
                <div
                  key={`r2-dup-${idx}`}
                  className="w-[320px] sm:w-[380px] md:w-[420px] shrink-0"
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-muted dark:text-gray-400 mt-6 flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-pharma inline-block animate-ping" />
            Hover over any review card to pause and inspect the study details.
          </p>
        </div>
      )}

      {/* ── View 2: Step-by-Step Swiper Slider ─────────────────────────── */}
      {viewMode === 'slider' && (
        <div className="max-w-6xl mx-auto px-4 mt-12">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, A11y]}
            spaceBetween={28}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            a11y={{
              prevSlideMessage: 'Previous testimonial',
              nextSlideMessage: 'Next testimonial',
            }}
            className="testimonial-swiper pb-14 pt-4"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id || testimonial.name} className="h-auto">
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </section>
  );
};

export default TestimonialCarousel;
