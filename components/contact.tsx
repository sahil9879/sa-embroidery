"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { site } from "@/lib/site";

export function Contact() {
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

  const mapQuery = encodeURIComponent(
    "Mujahid Colony, Opp. Nishtar Metro Station, 18-km Ferozpur Road, Lahore"
  );

  const rows = [
    { icon: MapPin, content: site.address },
    {
      icon: Phone,
      content: (
        <a href={`tel:${site.whatsapp}`} className="hover:text-maroon">
          {site.phoneDisplay}
        </a>
      ),
    },
    {
      icon: Mail,
      content: (
        <a
          href={`mailto:${site.email}`}
          className="break-all hover:text-maroon"
        >
          {site.email}
        </a>
      ),
    },
    { icon: Clock, content: site.hours },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="flex min-h-[calc(100svh-88px)] items-center overflow-hidden bg-cream"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-8 md:px-8 lg:grid-cols-2">
        <div style={fade(0)}>
          <span className="inline-block rounded-full bg-maroon px-6 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-white">
            Contact Us
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-maroon md:text-6xl">
            Visit our <span className="text-gold">factory</span>
          </h2>
          <p className="mt-3 text-lg text-stone-600">
            Walk in any time, we are open 24 hours.
          </p>

          <div className="mt-7">
            {rows.map((row, i) => (
              <div
                key={i}
                style={fade(150 + i * 120)}
                className="flex items-center gap-4 border-b border-stone-200 py-3.5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon shadow-md">
                  <row.icon className="h-5 w-5 text-white" />
                </span>
                <p className="font-semibold leading-relaxed text-stone-800">
                  {row.content}
                </p>
              </div>
            ))}
          </div>

          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            style={fade(650)}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1d9e4b] px-8 py-3.5 text-lg font-bold text-white shadow-lg transition hover:bg-[#178a3f]"
          >
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>

        <div
          style={fade(300)}
          className="relative overflow-hidden rounded-[2rem] shadow-[0_25px_55px_rgba(95,10,24,0.2)] ring-1 ring-stone-200"
        >
          <iframe
            title="SA Embroidery location map"
            src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
            className="h-[420px] w-full border-0 md:h-[500px]"
            loading="lazy"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-3xl bg-white/95 p-4 shadow-xl backdrop-blur sm:right-auto sm:w-80">
            <p className="text-lg font-extrabold text-stone-900">
              {site.name}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-stone-600">
              <MapPin className="h-4 w-4 shrink-0 text-maroon" />
              Mujahid Colony, Lahore
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-maroon px-6 py-2.5 font-bold text-white transition hover:bg-maroon-dark"
            >
              Get Directions <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}