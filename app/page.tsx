import { Button } from "@/components/ui/button";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Gallery } from "@/components/gallery";
import { Process } from "@/components/process";
import { Services } from "@/components/services";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section id="home" className="relative flex min-h-[calc(100svh-84px)] items-center overflow-hidden bg-[#5f0a18] text-cream">
        <div aria-hidden className="absolute inset-y-0 right-0 w-full lg:w-[54%]">
          <img
            src="/images/factory-machine.jpg"
            alt=""
            className="h-full w-full object-cover object-[35%_center]"
          />
          <div className="absolute inset-0 bg-[#8a1224]/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#5f0a18] via-[#5f0a18]/45 to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 md:px-8">
          <div className="max-w-xl">
            <h1 className="font-display text-5xl font-bold leading-[1.05] md:text-6xl">
              Embroidery for sports and garments
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cream/90 md:text-lg">
              Sports jerseys, garments, logos and caps embroidered at factory rates.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="lg" className="rounded-full px-7">
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get a quote on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-cream/70 px-7 text-cream hover:bg-cream hover:text-maroon"
              >
                <a href="#gallery">See our work</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Services />

      {/* Flow divider */}
      <div aria-hidden className="flex items-center justify-center gap-3 bg-cream py-2">
        <span className="h-px w-24 bg-gradient-to-r from-transparent to-gold" />
        <span className="h-2 w-2 rotate-45 bg-gold" />
        <span className="h-px w-24 bg-gradient-to-l from-transparent to-gold" />
      </div>

      {/* GALLERY */}
      <Gallery />

      {/* Flow divider */}
      <div aria-hidden className="flex items-center justify-center gap-3 bg-cream py-2">
        <span className="h-px w-24 bg-gradient-to-r from-transparent to-gold" />
        <span className="h-2 w-2 rotate-45 bg-gold" />
        <span className="h-px w-24 bg-gradient-to-l from-transparent to-gold" />
      </div>

      {/* PROCESS */}
      <Process />

      {/* ABOUT / OWNER */}
      <About />

      {/* CONTACT */}
      <Contact />
    </>
  );
}