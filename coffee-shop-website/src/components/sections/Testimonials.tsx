"use client";

import { useState, useEffect, useCallback } from "react";
import { testimonials } from "@/data/testimonials";

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <span
                    key={star}
                    className={`text-sm ${star <= rating ? "text-[--color-accent]" : "text-gray-300"
                        }`}
                >
                    ★
                </span>
            ))}
        </div>
    );
}

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, []);

    const prevSlide = () => {
        setActiveIndex(
            (prev) => (prev - 1 + testimonials.length) % testimonials.length
        );
    };

    // Auto-scroll
    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [nextSlide]);

    return (
        <section
            id="testimonials"
            className="section-padding bg-[--color-dark] relative overflow-hidden"
        >
            {/* Decorative */}
            <div className="absolute top-0 left-0 w-80 h-80 bg-[--color-secondary]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[--color-accent]/5 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-[--color-secondary] border border-[--color-secondary]/30 mb-4">
                        Testimonial
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        Kata Mereka Tentang{" "}
                        <span className="text-[--color-secondary]">Kami</span>
                    </h2>
                </div>

                {/* Carousel */}
                <div className="relative">
                    {/* Cards */}
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        >
                            {testimonials.map((t) => (
                                <div
                                    key={t.id}
                                    className="w-full flex-shrink-0 px-4"
                                >
                                    <div className="max-w-2xl mx-auto text-center">
                                        {/* Avatar placeholder */}
                                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[--color-secondary] to-[--color-accent] flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-[--color-secondary]/20">
                                            {t.name.charAt(0)}
                                        </div>

                                        <StarRating rating={t.rating} />

                                        <blockquote className="text-lg sm:text-xl text-gray-300 leading-relaxed mt-6 mb-6 italic">
                                            &ldquo;{t.comment}&rdquo;
                                        </blockquote>

                                        <div>
                                            <p className="text-white font-semibold text-base">
                                                {t.name}
                                            </p>
                                            <p className="text-[--color-warm-gray] text-sm mt-1">
                                                {t.role}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm"
                        aria-label="Previous"
                    >
                        ‹
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm"
                        aria-label="Next"
                    >
                        ›
                    </button>

                    {/* Dots */}
                    <div className="flex items-center justify-center gap-2 mt-10">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`transition-all duration-300 rounded-full ${index === activeIndex
                                    ? "w-8 h-2.5 bg-[--color-secondary]"
                                    : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
