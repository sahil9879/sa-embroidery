import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer id="contact" className="bg-maroon-dark text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold text-gold">{site.name}</p>
          <p className="mt-2 text-sm text-cream/80">{site.tagline}</p>
          <p className="mt-2 text-sm text-cream/80">Owner: {site.owner}</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> {site.address}</p>
          <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> {site.phoneDisplay}</p>
          <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> {site.email}</p>
          <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> {site.hours}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-gold">Quick Links</p>
          <ul className="mt-2 space-y-1 text-cream/80">
            <li><a href="#services" className="hover:text-gold">Services</a></li>
            <li><a href="#gallery" className="hover:text-gold">Gallery</a></li>
            <li><a href="#quote" className="hover:text-gold">Get a Quote</a></li>
            <li><Link href="/admin" className="hover:text-gold">Admin Login</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
