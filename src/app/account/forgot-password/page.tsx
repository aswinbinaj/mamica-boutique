"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="bg-[#fbf9f4] py-16 md:py-24 px-5">
      <div className="max-w-md mx-auto bg-white border border-[#e5ded0] p-8 md:p-10">
        <h1 className="font-display text-4xl text-[#16201a] text-center">
          Reset Password
        </h1>
        <div className="gold-divider" />
        {sent ? (
          <div className="mt-6 text-center space-y-4">
            <p className="text-sm text-[#0b4c25]">
              If an account exists for <strong>{email}</strong>, password reset
              instructions will be sent once email authentication is connected.
            </p>
            <Link
              href="/account/login"
              className="inline-block text-xs uppercase tracking-[0.2em] text-[#0b4c25] underline"
            >
              Back to Sign In
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mt-6 space-y-4"
          >
            <p className="text-xs text-[#66695f] text-center">
              Enter your email address and we will prepare a reset link.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.co.uk"
              className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3]"
              required
            />
            <button
              type="submit"
              className="w-full py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em] hover:bg-[#176538] cursor-pointer"
            >
              Send Reset Link
            </button>
            <p className="text-center text-xs">
              <Link href="/account/login" className="text-[#0b4c25] underline">
                Return to Sign In
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
