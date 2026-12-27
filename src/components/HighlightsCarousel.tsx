import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { HighlightSlide } from '../data/portfolio';
import { detectSwipeDirection, nextSlideIndex, prevSlideIndex } from '../utils/portfolio';
import { Reveal } from './Reveal';

interface HighlightsCarouselProps {
  slides: readonly HighlightSlide[];
}

export function HighlightsCarousel({ slides }: HighlightsCarouselProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = slides.length;

  useEffect(() => {
    if (!isAutoPlaying || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => nextSlideIndex(prev, totalSlides));
    }, 5600);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const direction = detectSwipeDirection(touchStartX.current, e.changedTouches[0].clientX);
    if (direction === 'next') {
      setActiveSlide((prev) => nextSlideIndex(prev, totalSlides));
    } else if (direction === 'prev') {
      setActiveSlide((prev) => prevSlideIndex(prev, totalSlides));
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      setActiveSlide((prev) => nextSlideIndex(prev, totalSlides));
    } else if (e.key === 'ArrowLeft') {
      setActiveSlide((prev) => prevSlideIndex(prev, totalSlides));
    }
  };

  return (
    <section
      id="highlights"
      data-nav-theme="light"
      className="w-full bg-white py-16 sm:py-24 px-5 sm:px-6"
    >
      <div className="max-w-[1080px] mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#0071E3] mb-1.5">Highlights</p>
              <h2 className="display-tight text-3xl sm:text-4xl font-semibold text-[#1D1D1F]">
                Direction, hackathons &amp; mindset.
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous highlight"
                onClick={() => setActiveSlide((prev) => prevSlideIndex(prev, totalSlides))}
                className="w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next highlight"
                onClick={() => setActiveSlide((prev) => nextSlideIndex(prev, totalSlides))}
                className="w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={isAutoPlaying ? 'Pause highlights' : 'Play highlights'}
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] flex items-center justify-center transition-colors cursor-pointer"
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
            </div>
          </div>

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Portfolio highlights"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative overflow-hidden rounded-[28px] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2"
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <article
                  key={slide.id}
                  aria-hidden={index !== activeSlide}
                  className={`w-full shrink-0 bg-gradient-to-br ${slide.accentClass} text-white px-7 sm:px-14 py-14 sm:py-20 min-h-[320px] sm:min-h-[380px] flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between text-xs text-white/75 tabular-nums">
                    <span className="font-medium tracking-wide">{slide.tag}</span>
                    <span>
                      0{index + 1} / 0{totalSlides}
                    </span>
                  </div>

                  <div className="max-w-3xl my-8">
                    <h3 className="display-tight text-2xl sm:text-4xl md:text-[42px] font-semibold leading-[1.15] text-white">
                      {slide.title}
                    </h3>
                    <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                      {slide.subtitle}
                    </p>
                  </div>

                  <div>
                    <a
                      href={slide.ctaHref}
                      tabIndex={index === activeSlide ? 0 : -1}
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-white text-[#1D1D1F] hover:bg-[#F5F5F7] text-sm font-medium transition-colors"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div
            className="mt-5 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Choose highlight slide"
          >
            {slides.map((slide, index) => {
              const selected = index === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show slide ${index + 1}: ${slide.tag}`}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    selected ? 'w-7 bg-[#1D1D1F]' : 'w-2 bg-[#D2D2D7] hover:bg-[#86868B]'
                  }`}
                />
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
