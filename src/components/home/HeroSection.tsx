"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { BUSINESS_INFO, BUNDLE_PRODUCT } from "@/data/catalog";
import { useLibraryUI } from "@/components/CheckoutContext";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { openCheckout } = useLibraryUI();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
      });

      gsap.from(".hero-book", {
        y: 36,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.to(".hero-parallax-slow", {
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F3EA] border-b border-[#183B32]/15"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7 space-y-7">
            <div className="hero-stagger flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#D7A85B]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#183B32] font-semibold">
                {BUSINESS_INFO.campaignEyebrow}
              </span>
            </div>

            <h1 className="hero-stagger font-editorial text-2xl sm:text-3xl lg:text-[1.95rem] xl:text-[2.2rem] leading-[1.15] tracking-[-0.02em] text-[#183B32]">
              <span className="block">A New Year. A New Mindset.</span>
              <span className="block italic text-[#252525]">
                A Whole New World of Knowledge.
              </span>
            </h1>

            <p className="hero-stagger text-base md:text-lg text-[#55524C] leading-relaxed max-w-lg">
              Don&apos;t just make resolutions. Build knowledge, develop new
              skills and give yourself the opportunity to grow — one book at a
              time.
            </p>

            <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/library"
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2.5 sm:whitespace-nowrap bg-[#183B32] hover:bg-[#0F2822] text-[#F7F3EA] px-5 sm:px-6 py-4 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] font-semibold transition-colors"
              >
                <span>Explore the Library</span>
                <ArrowRight className="w-4 h-4 text-[#D7A85B] shrink-0" />
              </Link>

              <button
                type="button"
                onClick={() => openCheckout("hero-secondary")}
                className="w-full sm:w-auto max-w-full inline-flex items-center justify-center gap-2 sm:whitespace-nowrap bg-transparent hover:bg-[#183B32]/5 text-[#183B32] border border-[#183B32]/40 hover:border-[#183B32] px-5 sm:px-6 py-4 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] font-semibold transition-colors cursor-pointer"
              >
                <span>
                  Get Instant Access — ₹{BUNDLE_PRODUCT.priceInr}
                </span>
              </button>
            </div>

            <div className="hero-stagger pt-6 border-t border-[#183B32]/15 grid grid-cols-3 gap-4 max-w-md text-xs text-[#55524C]">
              <div>
                <span className="font-editorial text-xl text-[#183B32] block">
                  12,000+
                </span>
                <span>Curated eBooks</span>
              </div>
              <div>
                <span className="font-editorial text-xl text-[#183B32] block">
                  16+
                </span>
                <span>Subject Shelves</span>
              </div>
              <div>
                <span className="font-editorial text-xl text-[#183B32] block">
                  500GB
                </span>
                <span>Audiobook Bonus</span>
              </div>
            </div>
          </div>

          {/* Right Open Editorial Book Display */}
          <div className="lg:col-span-5 relative">
            <div className="relative pt-6 pb-8 lg:pl-8 lg:border-l lg:border-[#183B32]/15">
              <div className="relative h-[380px] sm:h-[440px] flex items-center justify-center perspective-1200 hero-parallax-slow">
                {/* Back Left: Psychology of Money */}
                <div
                  className="hero-book absolute left-2 sm:left-8 top-10 w-36 sm:w-44 aspect-[2/3] book-shadow overflow-hidden bg-white"
                  style={{ transform: "rotate(-7deg)" }}
                >
                  <Image
                    src="/images/books/psychology-of-money.jpg"
                    alt="The Psychology of Money book cover"
                    fill
                    className="object-cover"
                    sizes="176px"
                    priority
                  />
                  <div className="book-spine-effect absolute inset-0 pointer-events-none" />
                </div>

                {/* Back Right: Ikigai */}
                <div
                  className="hero-book absolute right-2 sm:right-8 top-12 w-36 sm:w-44 aspect-[2/3] book-shadow overflow-hidden bg-white"
                  style={{ transform: "rotate(7deg)" }}
                >
                  <Image
                    src="/images/books/ikigai.jpg"
                    alt="Ikigai book cover"
                    fill
                    className="object-cover"
                    sizes="176px"
                    priority
                  />
                  <div className="book-spine-effect absolute inset-0 pointer-events-none" />
                </div>

                {/* Center Foreground: Atomic Habits */}
                <div className="hero-book relative z-20 w-48 sm:w-56 aspect-[2/3] book-shadow overflow-hidden bg-white border border-[#D7A85B]/45">
                  <Image
                    src="/images/books/atomic-habits.jpg"
                    alt="Atomic Habits book cover"
                    fill
                    className="object-cover"
                    sizes="224px"
                    priority
                  />
                  <div className="book-spine-effect absolute inset-0 pointer-events-none" />
                </div>
              </div>

              {/* Minimal Editorial Plate Caption */}
              <div className="mt-4 pt-4 border-t border-[#183B32]/15 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#55524C]">
                <span>Plate I · 2027 Digital Edition</span>
                <span className="text-[#183B32] font-medium">
                  English &amp; Hindi · PDF
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
