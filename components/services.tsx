"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    title: "Sports Jerseys",
    image: "/images/services/sports.jpg",
    text: "Logo, name and number embroidery for cricket and football jerseys.",
  },
  {
    title: "Garments Embroidery",
    image: "/images/services/garments.jpg",
    text: "Embroidery on shirts, jackets, hoodies and all types of garments.",
  },
  {
    title: "Logo Embroidery",
    image: "/images/services/logo.jpg",
    text: "Company, brand and team logos embroidered clean and sharp.",
  },
  {
    title: "Caps & Accessories",
    image: "/images/services/caps.jpg",
    text: "Caps and accessories with your logo, in any quantity.",
  },
];

export function Services() {
  const loop = [...services, ...services, ...services];
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  useEffect(() => {
    let frame: number;
    const step = () => {
      const el = trackRef.current;
      if (el && !dragging.current) {
        el.scrollLeft += 0.8;
        if (el.scrollLeft >= el.scrollWidth / 3) {
          el.scrollLeft -= el.scrollWidth / 3;
        }
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    dragging.current = true;
    startX.current = e.clientX;
    startScroll.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el || !dragging.current) return;
    el.scrollLeft = startScroll.current - (e.clientX - startX.current);
  };

  const endDrag = () => {
    dragging.current = false;
  };

  const onWheel = (e: React.WheelEvent) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollLeft += e.deltaY + e.deltaX;
  };

  return (
    <section id="services" className="overflow-hidden bg-cream">
      <div className="mx-auto max-w-7xl px-4 pt-10 text-center md:px-8">
        <h2 className="font-display text-4xl font-bold text-maroon md:text-5xl">
          Our <span className="text-gold">Specializations</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-stone-600">
          Specialized embroidery for sports and garments, made with care at
          factory rates.
        </p>
      </div>

      <div className="relative mt-6 overflow-hidden pb-10 pt-4 [clip-path:ellipse(130%_100%_at_50%_100%)]">
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onWheel={onWheel}
          onMouseLeave={endDrag}
          className="flex cursor-grab select-none gap-4 overflow-x-auto px-8 pb-4 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        >
          {loop.map((s, i) => (
            <article
              key={`${s.title}-${i}`}
              className="relative h-[420px] w-[82vw] max-w-[310px] shrink-0 overflow-hidden rounded-t-[2rem] shadow-[0_25px_50px_rgba(95,10,24,0.35)] ring-1 ring-black/10 md:h-[440px] md:w-[305px] md:max-w-none"
            >
              <img
                src={s.image}
                alt={s.title}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

              <div className="absolute inset-x-4 bottom-4 rounded-3xl bg-white/95 px-5 py-5 text-center shadow-[0_15px_35px_rgba(0,0,0,0.35)]">
                <h3 className="font-display text-2xl font-bold text-maroon">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  {s.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}