"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Send Your Design",
    text: "Share your logo on WhatsApp with quantity.",
    image: "/images/process/step-1.jpg",
    tilt: "-rotate-2",
  },
  {
    title: "Price & Sample",
    text: "We quote the price and make a sample first.",
    image: "/images/process/step-2.jpg",
    tilt: "rotate-1",
  },
  {
    title: "Production",
    text: "Embroidery on our machines, every piece checked.",
    image: "/images/process/step-3.jpg",
    tilt: "-rotate-1",
  },
];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" ref={ref} className="overflow-hidden bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-red-700/40 bg-white px-5 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-red-800">
            How It Works
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-maroon md:text-5xl">
            Simple<span className="text-gold">.</span>{" "}
            <span className="text-gold">Fast</span>
            <span className="text-gold">.</span> Done
            <span className="text-gold">.</span>
          </h2>
          <p className="mt-4 text-neutral-500">
            Your order moves through three easy steps.
          </p>
        </div>

        <div className="relative mx-auto mt-8 hidden max-w-4xl md:block">
          <div className="h-1 rounded-full bg-neutral-300" />
          <div
            className="absolute left-0 top-0 h-1 rounded-full bg-red-800 transition-all duration-[1600ms] ease-out"
            style={{ width: visible ? "100%" : "0%" }}
          />
          {[0, 50, 100].map((pos, i) => (
            <span
              key={pos}
              className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-800 shadow-[0_0_18px_rgba(185,28,28,0.8)] transition-all duration-500"
              style={{
                left: `${pos}%`,
                opacity: visible ? 1 : 0,
                scale: visible ? "1" : "0",
                transitionDelay: `${i * 550}ms`,
              }}
            />
          ))}
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`group overflow-hidden rounded-3xl bg-white shadow-[0_25px_50px_rgba(0,0,0,0.18)] transition-all duration-700 ease-out hover:!rotate-0 hover:-translate-y-3 hover:shadow-[0_35px_65px_rgba(0,0,0,0.28)] ${step.tilt}`}
              style={{
                opacity: visible ? 1 : 0,
                translate: visible ? "0 0" : "0 60px",
                transitionDelay: visible ? `${i * 250}ms` : "0ms",
              }}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={step.image}
                  alt={step.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-800 text-lg font-extrabold text-white shadow-lg">
                  {i + 1}
                </span>
              </div>
              <div className="p-5 text-center">
                <h3 className="text-2xl font-extrabold text-neutral-900">
                  <span className="text-red-800">{i + 1}.</span> {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-neutral-500">
                  {step.text}
                </p>
                <span className="mx-auto mt-4 block h-1 w-10 rounded-full bg-red-800 transition-all duration-500 group-hover:w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}