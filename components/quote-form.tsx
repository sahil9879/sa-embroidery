"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { site } from "@/lib/site";
import { API_URL } from "@/lib/api";

const services = ["Sheet Work", "Tilla Work", "Sequin Work", "Gala / Neck Design", "Border / Daman", "Custom Design"];

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [form, setForm] = useState({
    name: "", phone: "", service: services[0], fabric: "", quantity: "", details: "",
  });

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [key]: e.target.value });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const waText = encodeURIComponent(
    `Hello, my name is ${form.name || "..."}. I need ${form.service}. Fabric: ${form.fabric || "..."}, Quantity: ${form.quantity || "..."}. ${form.details}`
  );

  if (status === "done") {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-emerald-600" />
        <p className="font-display text-2xl font-bold text-maroon">Thank you! We have received your inquiry.</p>
        <p className="text-sm text-stone-600">We will contact you soon. If it is urgent, message us on WhatsApp.</p>
        <Button asChild variant="gold">
          <a href={`https://wa.me/${site.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" /> Send on WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Input required placeholder="Your name *" value={form.name} onChange={set("name")} />
      <Input required placeholder="Phone / WhatsApp number *" value={form.phone} onChange={set("phone")} />
      <select
        value={form.service}
        onChange={set("service")}
        className="h-11 w-full rounded-xl border border-stone-300 bg-white px-4 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/40"
      >
        {services.map((s) => <option key={s}>{s}</option>)}
      </select>
      <Input placeholder="Fabric (lawn, chiffon, silk...)" value={form.fabric} onChange={set("fabric")} />
      <Input placeholder="Quantity (how many suits / pieces)" value={form.quantity} onChange={set("quantity")} />
      <Input placeholder="City" name="city" />
      <Textarea
        className="sm:col-span-2"
        placeholder="Write the design details — gala, daman, border, colors, etc."
        value={form.details}
        onChange={set("details")}
      />
      {status === "error" && (
        <p className="text-sm text-red-600 sm:col-span-2">
          Something went wrong. Please message us on WhatsApp and we will reply.
        </p>
      )}
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          <Send className="h-4 w-4" /> {status === "sending" ? "Sending..." : "Get a Quote"}
        </Button>
        <Button asChild variant="outline" size="lg">
          <a href={`https://wa.me/${site.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </Button>
      </div>
    </form>
  );
}
