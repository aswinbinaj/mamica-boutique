import Link from "next/link";
import Image from "next/image";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { STORE_CONFIG, getWhatsAppUrl } from "@/config/store";
import { CATEGORIES } from "@/data/categories";

const SHOP_LINKS = [
  { label: "Shop all", href: "/shop" },
  { label: "New arrivals", href: "/new-arrivals" },
  { label: "Featured", href: "/featured" },
  { label: "Sale", href: "/sale" },
  ...CATEGORIES.map((c) => ({
    label: c.name,
    href: `/categories/${c.slug}`,
  })),
];

const HELP_LINKS = [
  { label: "How to order", href: "/how-to-order" },
  { label: "Shipping & delivery", href: "/shipping" },
  { label: "Returns & exchanges", href: "/returns" },
  { label: "Size guide", href: "/size-guide" },
  { label: "FAQs", href: "/faq" },
];

export function Footer() {
  const whatsappUrl = getWhatsAppUrl(
    "Hello Mamica Boutique, I have a question regarding your collection."
  );

  return (
    <footer className="bg-[#053717] text-[#fbf9f4]">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-6 md:pb-8">
        {/* Main Multi-Column Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.9fr_1.1fr] gap-12 lg:gap-10 pb-12 md:pb-16 border-b border-[#ebd09d]/20">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center bg-[#fbf9f4] px-3 py-1.5 rounded-sm"
              aria-label="Mamica Boutique Home"
            >
              <Image
                src="/images/mamica-logo.png"
                alt="Mamica Boutique"
                width={150}
                height={96}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="font-display italic text-xl text-[#ebd09d]">
              Wear Your Story. Own Your Style.
            </p>
            <p className="text-sm leading-relaxed text-[#fbf9f4]/75 font-light max-w-xs">
              Thoughtfully chosen sarees, heritage jewellery, maternity wear, and
              ready-to-wear blouses for UK &amp; European customers.
            </p>
          </div>

          {/* Shop Column */}
          <div>
            <h2 className="font-display text-[28px] md:text-[26px] font-medium text-[#ebd09d] mb-5 leading-none">
              Shop
            </h2>
            <ul className="space-y-3 text-[15px] md:text-[14px] text-[#fbf9f4]/85 font-light">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#ebd09d] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Column */}
          <div>
            <h2 className="font-display text-[28px] md:text-[26px] font-medium text-[#ebd09d] mb-5 leading-none">
              Help
            </h2>
            <ul className="space-y-3 text-[15px] md:text-[14px] text-[#fbf9f4]/85 font-light">
              {HELP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#ebd09d] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch Column */}
          <div>
            <h2 className="font-display text-[28px] md:text-[26px] font-medium text-[#ebd09d] mb-5 leading-none">
              Get in touch
            </h2>
            <ul className="space-y-3.5 text-[15px] md:text-[14px] text-[#fbf9f4]/85 font-light">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#ebd09d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25d366] shrink-0" />
                  <span>WhatsApp: {STORE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#ebd09d] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#d7b578] shrink-0" />
                  <span>{STORE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STORE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#ebd09d] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#d7b578] shrink-0" />
                  <span>{STORE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#ebd09d] transition-colors"
                >
                  Contact us
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#ebd09d] transition-colors"
                >
                  About us
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-[#ebd09d]/70">
              Free UK mainland Standard Delivery on orders over £50.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 md:pr-16 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[12px] text-[#fbf9f4]/70">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/privacy"
              className="hover:text-[#ebd09d] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#ebd09d] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span>
              © {new Date().getFullYear()} {STORE_CONFIG.brandName}. All rights reserved.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-2 text-[10px] tracking-[0.14em] uppercase text-[#ebd09d]/75">
              <span className="px-2 py-0.5 border border-[#ebd09d]/25">GBP £</span>
              <span className="px-2 py-0.5 border border-[#ebd09d]/25">UK &amp; Europe</span>
            </div>
            <div className="pt-3 border-t border-[#ebd09d]/15 sm:pt-0 sm:border-t-0 text-center sm:text-left">
              <a
                href="https://www.storebase.in/landing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-[#fbf9f4]/75 hover:text-[#ebd09d] transition-colors whitespace-nowrap"
              >
                Powered by <strong className="font-semibold text-[#fbf9f4]">StoreBase.IN</strong>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
