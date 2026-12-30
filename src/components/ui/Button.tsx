import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline-gold" | "outline-emerald" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 uppercase tracking-[0.2em] font-medium transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const sizes = {
    sm: "text-[11px] px-4 py-2.5",
    md: "text-xs px-6 py-3.5",
    lg: "text-xs px-8 py-4",
  };

  const variants = {
    primary: "bg-[#0b4c25] text-white hover:bg-[#176538] active:bg-[#053717]",
    "outline-gold":
      "border border-[#b79456] bg-white/40 text-[#0b4c25] hover:bg-[#0b4c25] hover:text-white hover:border-[#0b4c25]",
    "outline-emerald":
      "border border-[#0b4c25] bg-transparent text-[#0b4c25] hover:bg-[#0b4c25] hover:text-white",
    ghost: "bg-transparent text-[#0b4c25] hover:text-[#806230]",
  };

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
