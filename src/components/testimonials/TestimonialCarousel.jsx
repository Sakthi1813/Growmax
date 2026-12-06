import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Award } from 'lucide-react';
import testimonials from '../../data/testimonials';
import TestimonialCard from './TestimonialCard';
import SectionTitle from '../ui/SectionTitle';

const TestimonialCarousel = () => {
  return (
    <section className="py-24 relative overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-pharma dark:text-emerald-400 border border-emerald-500/25 mb-4 shadow-sm">
            <Award size={14} />
            <span>Peer-Reviewed &amp; Industry Trusted</span>
          </div>

          <SectionTitle
            title="Validated by Global Researchers"
            subtitle="Explore how leading pharmaceutical scientists, biotech innovators, and structural biophysicists accelerate lead discovery with GrowMax."
          />
        </div>
      </div>

      {/* Step-by-Step Auto-Advancing Slider */}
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
    </section>
  );
};

export default TestimonialCarousel;
