"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getSupabase } from "@/lib/supabase/client";
import { API_URL } from "@/lib/api";

type Inquiry = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  service: string;
  fabric: string;
  quantity: string;
  details: string;
  status: string;
};

export default function AdminPage() {
  const supabase = getSupabase();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [message, setMessage] = useState("");

  const authHeaders = useCallback(async () => {
    const { data } = await supabase!.auth.getSession();
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.session?.access_token ?? ""}`,
    };
  }, [supabase]);

  const load = useCallback(async () => {
    if (!supabase) return;
    try {
      const res = await fetch(`${API_URL}/api/inquiries`, {
        headers: await authHeaders(),
      });
      if (!res.ok) throw new Error("Could not load inquiries. Is the backend running?");
      const data = await res.json();
      setInquiries(data.inquiries ?? []);
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Error");
    }
  }, [supabase, authHeaders]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setLoggedIn(Boolean(data.session));
      if (data.session) load();
    });
  }, [supabase, load]);

  if (!supabase) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16">
        <Card><CardContent>
          <h1 className="font-display text-2xl font-bold text-maroon">Admin Setup Pending</h1>
          <p className="mt-2 text-sm text-stone-600">
            First write the Supabase URL and anon key in <code>frontend/.env.local</code>,
            then restart the frontend. Details are in the README.
          </p>
        </CardContent></Card>
      </section>
    );
  }

  async function login(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase!.auth.signInWithPassword({ email, password });
    if (error) setMessage(error.message);
    else { setLoggedIn(true); setMessage(""); load(); }
  }

  async function setStatus(id: string, status: string) {
    await fetch(`${API_URL}/api/inquiries/${id}`, {
      method: "PATCH",
      headers: await authHeaders(),
      body: JSON.stringify({ status }),
    });
    load();
  }

  if (!loggedIn) {
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <Card><CardContent>
          <h1 className="font-display text-2xl font-bold text-maroon">Admin Login</h1>
          <form onSubmit={login} className="mt-4 grid gap-3">
            <Input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            {message && <p className="text-sm text-red-600">{message}</p>}
            <Button type="submit">Login</Button>
          </form>
        </CardContent></Card>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold text-maroon">Inquiries</h1>
        <Button variant="outline" size="sm" onClick={async () => { await supabase.auth.signOut(); setLoggedIn(false); }}>
          Logout
        </Button>
      </div>
      {message && <p className="mt-3 text-sm text-red-600">{message}</p>}
      <div className="mt-6 grid gap-4">
        {inquiries.length === 0 && <p className="text-stone-500">No inquiries yet.</p>}
        {inquiries.map((q) => (
          <Card key={q.id}><CardContent>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-maroon">{q.name} — {q.phone}</p>
                <p className="text-sm text-stone-600">
                  {q.service} · Fabric: {q.fabric || "-"} · Quantity: {q.quantity || "-"}
                </p>
                <p className="mt-1 text-sm">{q.details}</p>
                <p className="mt-1 text-xs text-stone-400">
                  {new Date(q.created_at).toLocaleString()} · Status: {q.status}
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setStatus(q.id, "contacted")}>Contacted</Button>
                <Button size="sm" onClick={() => setStatus(q.id, "done")}>Done</Button>
              </div>
            </div>
          </CardContent></Card>
        ))}
      </div>
    </section>
  );
}
