"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/config/store";

export function WhatsAppFAB() {
  const pathname = usePathname();
  const isProductPage = pathname?.startsWith("/products/");
  const href = getWhatsAppUrl(
    "Hello Mamica Boutique, I would like assistance with an order or styling enquiry."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed right-5 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform animate-whatsapp ${
        isProductPage ? "bottom-24 lg:bottom-5" : "bottom-5"
      }`}
    >
      <MessageCircle className="w-6 h-6 md:w-7 md:h-7 stroke-[2]" />
    </a>
  );
}
