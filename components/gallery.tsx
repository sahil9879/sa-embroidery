"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const items = [
  { title: "Sports Jerseys", category: "Sports", image: "/images/services/sports.jpg" },
  { title: "Garments Embroidery", category: "Garments", image: "/images/services/garments.jpg" },
  { title: "Logo Embroidery", category: "Logo", image: "/images/services/logo.jpg" },
  { title: "Caps & Accessories", category: "Caps", image: "/images/services/caps.jpg" },
];

const filters = ["All", "Sports", "Garments", "Logo", "Caps"];

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const shown = useMemo(
    () => items.filter((i) => filter === "All" || i.category === filter),
    [filter]
  );

  const startAuto = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setActive((prev) => (prev + 1) % Math.max(shown.length, 1));
    }, 3500);
  };

  useEffect(() => {
    setActive(0);
    startAuto();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const choose = (index: number) => {
    setActive((index + shown.length) % shown.length);
    startAuto();
  };

  const current = shown[active] ?? shown[0];

  return (
    <section id="gallery" className="flex min-h-[calc(100svh-88px)] items-center overflow-hidden bg-cream">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 md:px-8 lg:grid-cols-[320px_1fr_340px]">
        <div>
          <span className="inline-block rounded-full border border-gold px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-maroon">
            Our Work
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] text-maroon md:text-5xl">
            See the <span className="italic text-gold">quality</span> up close
          </h2>
          <p className="mt-5 leading-relaxed text-stone-600">
            Click any photo to see it big. Every logo, every stitch, checked
            by hand.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={
                  filter === f
                    ? "rounded-full bg-maroon px-5 py-2 text-sm font-semibold text-white shadow transition"
                    : "rounded-full bg-white px-5 py-2 text-sm font-semibold text-maroon ring-1 ring-maroon/15 transition hover:bg-maroon/5"
                }
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative h-[400px] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_rgba(95,10,24,0.35)] ring-1 ring-gold/50 sm:h-[460px] md:h-[480px]">
            <div
              className="flex h-full transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {shown.map((item) => (
                <div key={item.image} className="relative h-full w-full shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                </div>
              ))}
            </div>
            <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-5 py-2.5 font-display text-lg font-bold text-maroon shadow-lg">
              {current?.title}
            </span>
          </div>

          <button
            aria-label="Previous photo"
            onClick={() => choose(active - 1)}
            className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-maroon-dark shadow-xl transition hover:brightness-110 md:-left-4"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            aria-label="Next photo"
            onClick={() => choose(active + 1)}
            className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-maroon-dark shadow-xl transition hover:brightness-110 md:-right-4"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 lg:grid-cols-2">
          {shown.map((item, i) => (
            <button
              key={item.image}
              onClick={() => choose(i)}
              className={
                active === i
                  ? "relative h-28 overflow-hidden rounded-2xl shadow-lg ring-4 ring-gold transition md:h-32"
                  : "relative h-28 overflow-hidden rounded-2xl shadow ring-1 ring-gold/40 transition hover:ring-2 hover:ring-gold md:h-32"
              }
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}