"use client";

import { useState } from "react";
import { useUIStore } from "@/store/ui";

export function ContactForm() {
  const showToast = useUIStore((s) => s.showToast);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast("Message noted (connect email backend to deliver).", "success");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  if (sent) {
    return (
      <div className="p-8 bg-[#fbf9f4] border border-[#b79456]/50 text-center space-y-2">
        <p className="font-display text-2xl text-[#0b4c25]">Thank you for reaching out</p>
        <p className="text-sm text-[#474b43]">
          For the fastest reply while email backend integration is pending, please reach us
          directly via WhatsApp or email{" "}
          <a href="mailto:mamicaboutique@gmail.com" className="underline text-[#0b4c25]">
            mamicaboutique@gmail.com
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
            Your Name *
          </label>
          <input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
            required
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
            required
          />
        </div>
      </div>
      <div>
        <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
          Subject
        </label>
        <input
          value={form.subject}
          onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
          placeholder="Sizing enquiry, order status, styling help..."
          className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
        />
      </div>
      <div>
        <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
          Message *
        </label>
        <textarea
          rows={5}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
          required
        />
      </div>
      <button
        type="submit"
        className="px-8 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#176538] cursor-pointer"
      >
        Send Message
      </button>
    </form>
  );
}
