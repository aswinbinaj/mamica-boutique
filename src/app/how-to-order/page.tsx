import Link from "next/link";
import { CheckCircle2, MessageCircle, Ruler, ShoppingBag, Truck } from "lucide-react";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { getWhatsAppUrl } from "@/config/store";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How to Order",
  description:
    "Step-by-step guide to browsing, sizing, ordering, and receiving your Mamica Boutique parcel.",
  path: "/how-to-order",
});

const STEPS = [
  {
    icon: ShoppingBag,
    step: "01",
    title: "Browse & Select Your Style",
    text: "Explore our sarees, jewellery, maternity wear, and ready-to-wear blouses. Click any colour swatch or gallery image to preview exact colourways and SKU details.",
  },
  {
    icon: Ruler,
    step: "02",
    title: "Check the Size Guide",
    text: "Open the Size Guide link next to the size options on any product page. Switch between Inches and CM to confirm your best fit before adding to bag.",
  },
  {
    icon: CheckCircle2,
    step: "03",
    title: "Add to Bag & Checkout",
    text: "Review your bag, apply any eligible discount code, choose UK Standard (£3.29, free over £50), UK Express (£4.12), or European delivery (£14.99), and submit your order.",
  },
  {
    icon: Truck,
    step: "04",
    title: "Dispatch & Tracking",
    text: "Orders are carefully packed and dispatched within 2–4 working days after payment confirmation. Tracking details are emailed once your parcel is on its way.",
  },
];

export default function HowToOrderPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[1000px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "How to Order", href: "/how-to-order" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            How to Order
          </h1>
          <p className="mt-2.5 text-sm md:text-base text-[#474b43] font-light max-w-xl">
            Ordering from Mamica Boutique is simple, transparent, and supported at every step.
          </p>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-5 md:px-10 pt-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STEPS.map(({ icon: Icon, step, title, text }) => (
            <div key={step} className="bg-[#fbf9f4] border border-[#e5ded0] p-7 space-y-3">
              <div className="flex items-center justify-between">
                <Icon className="w-6 h-6 text-[#b79456] stroke-[1.4]" />
                <span className="font-display text-3xl text-[#b79456]/60">{step}</span>
              </div>
              <h2 className="font-display text-2xl text-[#0b4c25]">{title}</h2>
              <p className="text-sm leading-relaxed text-[#474b43] font-light">{text}</p>
            </div>
          ))}
        </div>

        <div className="border border-[#b79456]/60 bg-[#fbf9f4] p-7 md:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-3xl text-[#0b4c25]">
              Need help placing your order?
            </h2>
            <p className="text-sm text-[#474b43]">
              Message us on WhatsApp for sizing advice, Channel Islands / Isle of Man delivery
              quotes, or styling recommendations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={getWhatsAppUrl("Hello Mamica Boutique, I'd like help placing an order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em] hover:bg-[#176538]"
            >
              <MessageCircle className="w-4 h-4 text-[#25d366]" />
              WhatsApp Us
            </a>
            <Link
              href="/shop"
              className="px-6 py-3.5 border border-[#b79456] text-[#0b4c25] text-xs uppercase tracking-[0.2em] hover:bg-[#0b4c25] hover:text-white transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
