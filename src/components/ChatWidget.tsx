"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Card = { _id: string; name: string; image: string; unit: string; price: number; discountPrice?: number | null };
type Message = { role: "user" | "model"; text: string; products?: Card[] };

const SUGGESTIONS = ["আজ রাতের জন্য সহজ রান্নার আইডিয়া দাও", "৫০০ টাকার মধ্যে বাজার সাজেশন", "কোন কোন পণ্যে ছাড় আছে?"];

export default function ChatWidget() {
  const { data: session } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", text: "আসসালামু আলাইকুম! আমি GreenBasket-এর AI সহকারী। রেসিপি, বাজেট বা পণ্যের সাজেশন চাইলে বলুন।" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const next: Message[] = [...messages, { role: "user", text: content }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);

    try {
      // প্রথম স্বাগত বার্তা বাদ দিয়ে শুধু আসল কথোপকথন পাঠানো হয়
      const history = next.slice(1).map((m) => ({ role: m.role, text: m.text }));
      const res = await api<{ data: { reply: string; products: Card[] } }>("/api/ai/chat", {
        method: "POST",
        body: { messages: history },
      });
      setMessages([...next, { role: "model", text: res.data.reply, products: res.data.products }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "উত্তর আনা যায়নি");
    }
    setLoading(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open AI chat"}
        className="fixed bottom-5 right-5 z-40 rounded-full bg-accent px-5 py-3 font-semibold text-white shadow-lg"
      >
        {open ? "✕ Close" : "💬 AI Assistant"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 z-40 flex h-[32rem] max-h-[75vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-2xl"
          >
            <div className="bg-primary px-4 py-3 text-white">
              <p className="font-bold">GreenBasket AI</p>
              <p className="text-xs text-white/70">গ্রোসারি সাজেশন ও রেসিপি সহকারী</p>
            </div>

            {!session ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
                <p>AI সহকারী ব্যবহার করতে আগে লগইন করুন।</p>
                <Link href="/login" onClick={() => setOpen(false)} className="rounded-full bg-accent px-6 py-2 font-semibold text-white">
                  Login
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto bg-cream p-4">
                  {messages.map((m, i) => (
                    <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                      <p className={`inline-block max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm ${m.role === "user" ? "bg-primary text-white" : "bg-white shadow-sm"}`}>
                        {m.text}
                      </p>
                      {m.products && m.products.length > 0 && (
                        <div className="mt-2 space-y-2">
                          {m.products.map((p) => (
                            <Link
                              key={p._id}
                              href={`/shop/${p._id}`}
                              onClick={() => setOpen(false)}
                              className="flex items-center gap-3 rounded-xl bg-white p-2 text-left shadow-sm"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={p.image} alt={p.name} className="h-12 w-12 rounded-lg object-cover" />
                              <div className="text-sm">
                                <p className="font-semibold">{p.name}</p>
                                <p className="text-primary">
                                  ৳{p.discountPrice ?? p.price} <span className="text-xs text-ink/60">/ {p.unit}</span>
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {messages.length === 1 && (
                    <div className="flex flex-wrap gap-2">
                      {SUGGESTIONS.map((s) => (
                        <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-primary/30 bg-white px-3 py-1 text-xs text-primary">
                          {s}
                        </button>
                      ))}
                    </div>
                  )}

                  {loading && <p className="inline-block animate-pulse rounded-2xl bg-white px-4 py-2 text-sm shadow-sm">ভাবছি...</p>}
                  {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                  <div ref={bottomRef} />
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(input);
                  }}
                  className="flex gap-2 border-t border-primary/10 p-3"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="কী লাগবে লিখুন..."
                    maxLength={500}
                    className="min-w-0 flex-1 rounded-full border border-primary/20 px-4 py-2 text-sm outline-none focus:border-primary"
                  />
                  <button type="submit" disabled={loading || !input.trim()} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
                    Send
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}