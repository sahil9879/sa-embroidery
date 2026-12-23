"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  ["Home", "home"],
  ["Services", "services"],
  ["Gallery", "gallery"],
  ["Process", "process"],
  ["About", "about"],
  ["Contact", "contact"],
] as const;

export function Header() {
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const lockUntil = useRef(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      if (Date.now() < lockUntil.current) return;

      const point = window.innerHeight * 0.45;
      let current: string = links[0][1];
      for (const [, id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= point) {
          current = id;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (id: string) => {
    setActive(id);
    setMenuOpen(false);
    lockUntil.current = Date.now() + 900;
  };

  return (
    <header className="sticky top-0 z-50 bg-cream px-3 pt-3 md:px-6 md:pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full bg-white py-3 pl-6 pr-3 shadow-[0_10px_35px_rgba(95,10,24,0.14)] ring-1 ring-maroon/5 md:pr-4">
        <Link
          href="/"
          className="shrink-0 font-display text-2xl font-bold leading-none text-maroon"
        >
          SA Embroidery
        </Link>

        <nav className="hidden items-center gap-1 text-[15px] font-medium text-stone-800 lg:flex">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => goTo(id)}
              className={
                active === id
                  ? "rounded-full bg-maroon px-4 py-2 text-white transition-colors duration-300"
                  : "rounded-full px-4 py-2 transition-colors duration-300 hover:bg-maroon/5 hover:text-maroon"
              }
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          aria-label="Menu"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon/5 text-maroon lg:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-[#1d9e4b] px-4 py-2.5 text-[15px] font-semibold text-white transition hover:bg-[#178a3f] sm:flex"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>

      {menuOpen && (
        <nav className="mx-auto mt-2 max-w-7xl rounded-3xl bg-white p-3 shadow-[0_10px_35px_rgba(95,10,24,0.14)] ring-1 ring-maroon/5 lg:hidden">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => goTo(id)}
              className={
                active === id
                  ? "block rounded-full bg-maroon px-5 py-3 font-semibold text-white"
                  : "block rounded-full px-5 py-3 font-medium text-stone-800 hover:bg-maroon/5"
              }
            >
              {label}
            </a>
          ))}
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#1d9e4b] px-5 py-3 font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}