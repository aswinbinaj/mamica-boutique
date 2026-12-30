"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth";
import { useUIStore } from "@/store/ui";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const showToast = useUIStore((s) => s.showToast);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 4) {
      setError("Please enter a valid email and password.");
      return;
    }
    login(email);
    showToast("Signed in to Mamica Boutique (demo session).", "success");
    router.push("/account");
  };

  return (
    <div className="bg-[#fbf9f4] py-16 md:py-24 px-5">
      <div className="max-w-md mx-auto bg-white border border-[#e5ded0] p-8 md:p-10">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#806230] text-center">
          Mamica Boutique
        </p>
        <h1 className="mt-2 font-display text-4xl text-[#16201a] text-center">
          Sign In
        </h1>
        <div className="gold-divider" />

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
              placeholder="you@example.co.uk"
              required
            />
          </div>
          <div>
            <div className="flex justify-between mb-1.5">
              <label className="text-xs uppercase tracking-[0.14em] text-[#474b43]">
                Password
              </label>
              <Link
                href="/account/forgot-password"
                className="text-xs text-[#0b4c25] hover:text-[#806230]"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
              required
            />
          </div>
          {error && <p className="text-xs text-red-700">{error}</p>}
          <button
            type="submit"
            className="w-full py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#176538] cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#66695f]">
          New to Mamica Boutique?{" "}
          <Link href="/account/register" className="text-[#0b4c25] underline">
            Create an account
          </Link>
        </p>
        <p className="mt-3 text-center text-[11px] text-[#66695f]">
          Mock authentication is enabled until the backend is connected.
        </p>
      </div>
    </div>
  );
}
