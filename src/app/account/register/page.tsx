"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth";
import { useUIStore } from "@/store/ui";

export default function RegisterPage() {
  const router = useRouter();
  const register = useAuthStore((s) => s.register);
  const showToast = useUIStore((s) => s.showToast);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
    });
    showToast("Account created (demo session).", "success");
    router.push("/account");
  };

  return (
    <div className="bg-[#fbf9f4] py-16 md:py-24 px-5">
      <div className="max-w-md mx-auto bg-white border border-[#e5ded0] p-8 md:p-10">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#806230] text-center">
          Join Mamica Boutique
        </p>
        <h1 className="mt-2 font-display text-4xl text-[#16201a] text-center">
          Create Account
        </h1>
        <div className="gold-divider" />

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                First Name
              </label>
              <input
                value={form.firstName}
                onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                className="w-full px-3 py-2.5 text-sm border border-[#d9d2c3]"
                required
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                Last Name
              </label>
              <input
                value={form.lastName}
                onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                className="w-full px-3 py-2.5 text-sm border border-[#d9d2c3]"
                required
              />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full px-3 py-2.5 text-sm border border-[#d9d2c3]"
              required
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
              Phone (Optional)
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="w-full px-3 py-2.5 text-sm border border-[#d9d2c3]"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              className="w-full px-3 py-2.5 text-sm border border-[#d9d2c3]"
              minLength={6}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#176538] cursor-pointer"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#66695f]">
          Already have an account?{" "}
          <Link href="/account/login" className="text-[#0b4c25] underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
