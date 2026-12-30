"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { useUIStore } from "@/store/ui";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");
  const showToast = useUIStore((s) => s.showToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      showToast("Please enter a valid email address.", "error");
      return;
    }
    setError("");
    setSubscribed(true);
    showToast("Welcome to the Mamica list!", "success");
    setEmail("");
  };

  return (
    <section className="py-16 md:py-24 bg-[#fbf9f4] border-t border-[#e5ded0]">
      <div className="max-w-[920px] mx-auto px-5 md:px-10">
        <div className="relative bg-white border border-[#b79456]/45 px-6 py-12 sm:px-12 sm:py-16 md:px-16 text-center">
          {/* Subtle inner editorial hairline corners */}
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-2.5 border border-[#ece7db]"
          />

          <div className="relative z-10 max-w-[560px] mx-auto">
            <p className="eyebrow-rule text-[#806230] justify-center">
              Private Access
            </p>

            <h2 className="mt-4 font-display text-[36px] sm:text-[42px] md:text-[48px] font-normal text-[#16201a] leading-[1.1]">
              Join the{" "}
              <em className="italic text-[#0b4c25] font-normal">Mamica</em> list
            </h2>

            <div className="gold-divider" />

            <p className="text-[14px] md:text-[15px] leading-relaxed text-[#474b43] font-light max-w-[440px] mx-auto">
              Be the first to discover new arrivals, limited festive edits, and
              seasonal offers straight to your inbox.
            </p>

            {subscribed ? (
              <div className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#f4f0e8] border border-[#b79456]/50 text-sm text-[#0b4c25]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Welcome to Mamica Boutique — you&rsquo;re on the list.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-9 max-w-[500px] mx-auto"
              >
                <div className="flex flex-col sm:flex-row items-stretch border border-[#d9d2c3] bg-[#fbf9f4] focus-within:border-[#0b4c25] transition-colors">
                  <div className="flex-1 flex items-center gap-2.5 px-4 py-3.5">
                    <Mail className="w-4 h-4 text-[#806230] shrink-0" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="Your email address"
                      aria-label="Your email address"
                      className="w-full bg-transparent text-sm text-[#16201a] placeholder:text-[#66695f] outline-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0b4c25] text-[#ebd09d] text-[11px] font-medium uppercase tracking-[0.22em] hover:bg-[#176538] active:bg-[#053717] transition-colors cursor-pointer shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {error && (
                  <p className="mt-2.5 text-xs text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <p className="mt-4 text-[11px] text-[#66695f] tracking-[0.02em]">
                  No spam, unsubscribe anytime. Read our{" "}
                  <Link
                    href="/privacy"
                    className="underline underline-offset-2 text-[#0b4c25] hover:text-[#806230]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
