"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { site } from "@/lib/site";

type Msg = { from: "bot" | "user"; text: string };

const quick = ["Get a Quote", "Our Services", "Factory Location", "Opening Hours"];

function reply(input: string): string {
  const t = input.toLowerCase();
  if (/(price|rate|cost|quote|charges|kitna|qeemat)/.test(t))
    return "Price depends on logo size, stitches and quantity. Share your logo and quantity on WhatsApp and we will quote you the best factory rate.";
  if (/(service|jersey|garment|logo|cap|hoodie|shirt|uniform)/.test(t))
    return "We do Sports Jerseys, Garments Embroidery, Logo Embroidery, and Caps & Accessories. Share your design on WhatsApp to start your order.";
  if (/(location|address|where|factory|kahan)/.test(t))
    return `Our factory is at ${site.address}. You can also tap Get Directions in the Contact section.`;
  if (/(hour|time|open|timing|kab)/.test(t))
    return "We are open 24 hours. Walk in any time or message us on WhatsApp.";
  if (/(order|process|sample|delivery|time lagega|kitne din)/.test(t))
    return "Ordering is simple: 1) Send your design on WhatsApp with quantity. 2) We quote the price and make a sample first. 3) Production on our machines, every piece checked.";
  if (/(phone|number|contact|whatsapp|call)/.test(t))
    return `You can call or WhatsApp us at ${site.phoneDisplay}, or email ${site.email}.`;
  if (/(owner|shahzad)/.test(t))
    return "SA Embroidery is run under the personal supervision of owner Shahzad Anwar.";
  if (/(hi|hello|salam|assalam)/.test(t))
    return "Wa Alaikum Assalam! Welcome to SA Embroidery. Ask me about prices, services or location.";
  if (/(thank|shukriya)/.test(t))
    return "You are welcome! For your order, message us on WhatsApp any time.";
  return "I can help with prices, services, location and timings. For anything else, tap Chat on WhatsApp and our team will reply.";
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      from: "bot",
      text: "Assalam o Alaikum! Welcome to SA Embroidery. How can I help you today?",
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value) return;
    setMsgs((m) => [...m, { from: "user", text: value }]);
    setInput("");
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: reply(value) }]);
    }, 600);
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 z-50 flex h-[520px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl bg-cream shadow-[0_25px_60px_rgba(74,6,19,0.35)] ring-1 ring-gold/50">
          <div className="flex items-center gap-3 bg-maroon-dark px-4 py-3 text-cream">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-gold">
              <img src="/images/sa-logo.png" alt="SA" className="h-9 w-9 object-contain" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-bold leading-tight">
                SA Embroidery Assistant
              </p>
              <p className="flex items-center gap-1.5 text-xs text-cream/80">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Typically replies instantly
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1 transition hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) =>
              m.from === "bot" ? (
                <div key={i} className="flex items-start gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-gold">
                    <img src="/images/sa-logo.png" alt="SA" className="h-7 w-7 object-contain" />
                  </span>
                  <p className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-sm leading-relaxed text-maroon shadow-sm">
                    {m.text}
                  </p>
                </div>
              ) : (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[80%] rounded-2xl rounded-tr-sm bg-[#1d9e4b] px-3.5 py-2.5 text-sm leading-relaxed text-white shadow-sm">
                    {m.text}
                  </p>
                </div>
              )
            )}
            <div ref={bottomRef} />
          </div>

          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {quick.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="rounded-full border border-gold bg-white px-3.5 py-1.5 text-xs font-semibold text-maroon transition hover:bg-gold hover:text-white"
              >
                {q}
              </button>
            ))}
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-[#1d9e4b] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#178a3f]"
            >
              <MessageCircle className="h-3.5 w-3.5" /> Chat on WhatsApp
            </a>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-gold/30 bg-white px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="min-w-0 flex-1 rounded-full border border-stone-200 px-4 py-2.5 text-sm outline-none focus:border-gold"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-white shadow transition hover:brightness-110"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open chat"
        className="fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#22c55e] shadow-[0_15px_35px_rgba(34,197,94,0.45)] transition hover:scale-105"
      >
        {open ? (
          <X className="h-8 w-8 text-white" />
        ) : (
          <MessageCircle className="h-8 w-8 fill-white text-white" />
        )}
      </button>
    </>
  );
}