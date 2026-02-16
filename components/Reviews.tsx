"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import { REVIEWS, PROPERTY } from "@/lib/constants";
import { Star, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-olive py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Titolo + rating */}
        <AnimatedSection className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-terracotta-light">
            Recensioni degli ospiti
          </p>
          <h2 className="font-heading text-4xl font-semibold text-cream md:text-5xl">
            Cosa dicono di noi
          </h2>

          {/* Rating badge */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="font-heading text-5xl font-bold text-terracotta">
              {PROPERTY.rating}
            </span>
            <div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-terracotta text-terracotta"
                  />
                ))}
              </div>
              <p className="text-xs text-cream/60">
                {PROPERTY.reviewCount} recensioni
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Carosello recensioni */}
        <AnimatedSection delay={0.2}>
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="reviews-swiper pb-12"
          >
            {REVIEWS.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="flex h-full flex-col rounded-xl border border-cream/10 bg-white/5 p-6 backdrop-blur-sm">
                  {/* Quote icon */}
                  <Quote size={28} className="mb-3 text-terracotta/40" />

                  {/* Testo */}
                  <p className="mb-auto font-heading text-base italic leading-relaxed text-cream/90">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  {/* Autore */}
                  <div className="mt-5 flex items-center justify-between border-t border-cream/10 pt-4">
                    <div>
                      <p className="text-sm font-semibold text-cream">
                        {review.author}
                      </p>
                      <p className="text-xs text-cream/50">{review.date}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className="fill-terracotta text-terracotta"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </AnimatedSection>
      </div>
    </section>
  );
}
