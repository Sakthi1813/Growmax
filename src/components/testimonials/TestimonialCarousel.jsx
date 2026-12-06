import React, { useState, useEffect, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Award, MessageSquarePlus, Star, CheckCircle2, Send, X } from 'lucide-react';
import { services } from '../../data/services';
import {
  fetchReviews,
  addReview,
  loadLocalReviews,
  isCloudReviewsEnabled,
} from '../../utils/reviewsStore';
import TestimonialCard from './TestimonialCard';
import SectionTitle from '../ui/SectionTitle';

const TestimonialCarousel = () => {
  const [reviews, setReviews] = useState(() => loadLocalReviews());
  const [showForm, setShowForm] = useState(false);
  const [justSubmitted, setJustSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Form fields
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [institution, setInstitution] = useState('');
  const [tag, setTag] = useState(services[1]?.title || 'MD Simulation');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [quote, setQuote] = useState('');

  const syncReviews = useCallback(async () => {
    const latest = await fetchReviews();
    setReviews(latest);
  }, []);

  // Load reviews on mount + keep live synced with cloud DB / other tabs
  useEffect(() => {
    syncReviews();

    const onFocus = () => syncReviews();
    const onStorage = (e) => {
      if (e.key === 'growmax_real_reviews_v1') {
        setReviews(loadLocalReviews());
      }
    };

    window.addEventListener('focus', onFocus);
    window.addEventListener('storage', onStorage);

    let intervalId;
    if (isCloudReviewsEnabled()) {
      intervalId = setInterval(syncReviews, 12000);
    }

    return () => {
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('storage', onStorage);
      if (intervalId) clearInterval(intervalId);
    };
  }, [syncReviews]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (name.trim().length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (quote.trim().length < 8) {
      setFormError('Please write a brief review (at least 8 characters).');
      return;
    }

    setIsSubmitting(true);
    try {
      const { allReviews } = await addReview({
        name,
        role,
        institution,
        tag,
        rating,
        quote,
      });
      setReviews(allReviews);
      setName('');
      setRole('');
      setInstitution('');
      setRating(5);
      setQuote('');
      setShowForm(false);
      setJustSubmitted(true);
      setTimeout(() => setJustSubmitted(false), 5000);
    } catch (err) {
      console.error('Review submit error:', err);
      setFormError(
        err?.message?.includes('Firebase')
          ? `${err.message}. Please verify your Firebase Realtime Database Rules are published.`
          : 'Could not publish review to database. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/15 bg-white dark:bg-[#070E1C] text-navy dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-pharma dark:focus:border-emerald-400 focus:ring-2 focus:ring-pharma/20 outline-none transition text-sm';

  return (
    <section className="py-12 relative overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-pharma dark:text-emerald-400 border border-emerald-500/25 mb-3 shadow-sm">
            <Award size={14} />
            <span>Peer-Reviewed &amp; Researcher Trusted</span>
          </div>

          <SectionTitle
            title="Validated by Researchers"
            subtitle="Authentic reviews submitted directly by researchers and clients who worked with GrowMax."
          />

          {/* Write a Review Toggle Button */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setFormError('');
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-pharma to-teal-600 hover:from-pharma-dark hover:to-teal-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-pharma/25 hover:shadow-pharma/40 transition-all cursor-pointer"
            >
              {showForm ? <X size={15} /> : <MessageSquarePlus size={15} />}
              <span>{showForm ? 'Close Review Form' : 'Write a Review'}</span>
            </button>
          </div>

          {/* Live Confirmation Toast */}
          {justSubmitted && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-pharma dark:text-emerald-300 text-xs font-semibold">
              <CheckCircle2 size={15} />
              <span>Thank you! Your review is now published live on the website.</span>
            </div>
          )}
        </div>

        {/* Real-Time Review Submission Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto mt-8 p-6 sm:p-8 rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-[#0C1527]/95 border border-emerald-500/30 shadow-2xl text-left"
          >
            <h3 className="text-lg sm:text-xl font-extrabold text-navy dark:text-white mb-1">
              Share Your Experience
            </h3>
            <p className="text-xs text-muted dark:text-gray-400 mb-5">
              Your review will appear immediately on the website.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rev-name" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-1.5">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  placeholder="Dr. Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="rev-role" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-1.5">
                  Role / Designation
                </label>
                <input
                  id="rev-role"
                  type="text"
                  placeholder="Research Scholar / Scientist"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="rev-inst" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-1.5">
                  University / Company
                </label>
                <input
                  id="rev-inst"
                  type="text"
                  placeholder="Institution / Organization"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="rev-service" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-1.5">
                  Service Used
                </label>
                <select
                  id="rev-service"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className={inputClass}
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.title} className="bg-white dark:bg-[#0A1220] text-navy dark:text-white">
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Interactive Star Picker */}
            <div className="mt-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-1.5">
                Rating
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((starVal) => {
                  const active = (hoverRating || rating) >= starVal;
                  return (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setRating(starVal)}
                      onMouseEnter={() => setHoverRating(starVal)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 rounded-lg hover:scale-110 transition cursor-pointer"
                      aria-label={`Rate ${starVal} out of 5 stars`}
                    >
                      <Star
                        size={22}
                        className={
                          active
                            ? 'fill-amber-400 text-amber-400 drop-shadow-[0_1px_4px_rgba(251,191,36,0.45)]'
                            : 'text-gray-300 dark:text-gray-600'
                        }
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-bold text-navy dark:text-gray-300">
                  {rating} / 5
                </span>
              </div>
            </div>

            {/* Review Quote */}
            <div className="mt-4">
              <label htmlFor="rev-quote" className="block text-xs font-bold uppercase tracking-wider text-navy dark:text-gray-200 mb-1.5">
                Your Review <span className="text-red-500">*</span>
              </label>
              <textarea
                id="rev-quote"
                rows={3}
                required
                placeholder="Share your feedback on our simulation quality, plots, or turnaround..."
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className={inputClass + ' resize-vertical'}
              />
            </div>

            {formError && (
              <p className="mt-3 text-xs font-medium text-red-500">{formError}</p>
            )}

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-muted dark:text-gray-400 hover:text-navy dark:hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pharma to-teal-600 hover:from-pharma-dark hover:to-teal-700 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg shadow-pharma/25 disabled:opacity-60 cursor-pointer"
              >
                <Send size={14} />
                <span>{isSubmitting ? 'Publishing...' : 'Publish Review'}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Reviews Display: Empty / 1-2 Grid / 3+ Step-by-Step Slider */}
      <div className="max-w-6xl mx-auto px-4 mt-8 relative z-10">
        {reviews.length === 0 ? (
          <div className="max-w-xl mx-auto rounded-2xl p-8 text-center backdrop-blur-xl bg-white/75 dark:bg-[#0C1527]/80 border border-dashed border-emerald-500/35 shadow-lg">
            <p className="text-base font-bold text-navy dark:text-white">
              No reviews yet
            </p>
            <p className="text-xs sm:text-sm text-muted dark:text-gray-300 mt-1.5 leading-relaxed">
              We display only genuine client feedback. Have you worked with GrowMax? Click{' '}
              <strong className="text-pharma dark:text-emerald-400">Write a Review</strong> above to share your experience live.
            </p>
          </div>
        ) : reviews.length < 3 ? (
          <div
            className={`grid gap-7 ${
              reviews.length === 1
                ? 'grid-cols-1 max-w-md mx-auto'
                : 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
            }`}
          >
            {reviews.map((testimonial) => (
              <div key={testimonial.id || testimonial.createdAt} className="h-full">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        ) : (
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
            loop={reviews.length > 3}
            a11y={{
              prevSlideMessage: 'Previous testimonial',
              nextSlideMessage: 'Next testimonial',
            }}
            className="testimonial-swiper pb-12 pt-2"
          >
            {reviews.map((testimonial) => (
              <SwiperSlide key={testimonial.id || testimonial.createdAt} className="h-auto">
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
};

export default TestimonialCarousel;
