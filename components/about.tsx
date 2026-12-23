"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function About() {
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
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fade = (delay: number) => ({
    opacity: visible ? 1 : 0,
    translate: visible ? "0 0" : "0 40px",
    transition: `all 800ms ease-out ${delay}ms`,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="relative flex min-h-[calc(100svh-88px)] items-center overflow-hidden bg-[#4a0613] text-cream"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-4 md:px-8 lg:grid-cols-2">
        <div style={fade(0)}>
          <span className="inline-block rounded-full border border-gold/70 px-5 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-gold">
            About SA Embroidery
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.1] md:text-6xl">
            Crafting Excellence,{" "}
            <span className="italic text-gold">Stitch by Stitch</span>
          </h2>
          <p className="mt-5 text-lg font-semibold">
            Under the personal supervision of owner {site.owner}
          </p>
          <span className="mt-4 block h-0.5 w-16 bg-gold" />
          <p className="mt-4 max-w-lg leading-relaxed text-cream/80">
            At SA Embroidery, we make sports jerseys, garments, logos and
            caps with clean, sharp embroidery. Small order or bulk work,
            every piece is checked by hand before delivery.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-maroon-dark shadow-lg transition hover:brightness-110"
            >
              Get Free Quote <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="#process"
              className="inline-flex items-center gap-2 rounded-full border border-cream/60 px-7 py-3.5 font-bold text-cream transition hover:bg-cream/10"
            >
              Explore Our Process <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <blockquote className="mt-5 border-l-2 border-gold pl-5">
            <p className="font-display text-lg italic leading-relaxed text-cream/90">
              “Every stitch carries our name. That is why we never
              compromise on quality.”
            </p>
            <footer className="mt-2 text-sm font-semibold text-gold">
              — {site.owner}
            </footer>
          </blockquote>
        </div>

        <div className="relative" style={fade(200)}>
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] ring-1 ring-gold/40">
            <img
              src="/images/about/main.jpg"
              alt="Embroidery machines at SA Embroidery"
              className="h-[300px] w-full object-cover md:h-[310px]"
            />
          </div>

          <img
            src="/images/about/small-1.jpg"
            alt="Embroidery machine close-up"
            className="absolute -right-2 -top-6 hidden w-44 rotate-2 rounded-3xl shadow-2xl ring-4 ring-cream md:block lg:-right-6"
          />

          <div className="relative z-10 mx-4 -mt-14 rounded-3xl bg-white p-5 text-stone-800 shadow-[0_25px_50px_rgba(0,0,0,0.45)] md:mx-10">
            <div className="flex items-center gap-4">
              <img
                src="/images/about/small-2.jpg"
                alt={site.owner}
                className="h-16 w-16 rounded-full object-cover object-top ring-2 ring-gold"
              />
              <div>
                <h3 className="font-display text-2xl font-bold text-maroon">
                  {site.owner}
                </h3>
                <p className="text-sm text-stone-500">
                  Owner, SA Embroidery
                </p>
              </div>
            </div>

            <div className="mt-3 space-y-1.5 border-t border-stone-200 pt-3 text-[15px] font-medium">
              <p className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                  <MapPin className="h-4 w-4" />
                </span>
                {site.address}
              </p>
              <p className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                  <Clock className="h-4 w-4" />
                </span>
                {site.hours}
              </p>
              <p className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                  <Phone className="h-4 w-4" />
                </span>
                <a href={`tel:${site.whatsapp}`} className="hover:underline">
                  {site.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/20 text-maroon">
                  <Mail className="h-4 w-4" />
                </span>
                <a href={`mailto:${site.email}`} className="break-all hover:underline">
                  {site.email}
                </a>
              </p>
            </div>

            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-bold text-maroon-dark shadow transition hover:brightness-110"
            >
              <MessageCircle className="h-5 w-5" /> Chat With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}