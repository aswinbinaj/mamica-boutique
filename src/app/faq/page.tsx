"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";

const FAQS = [
  {
    q: "How much does delivery cost in the UK and Europe?",
    a: "Standard UK Delivery is £3.29 (2–4 working days) and is free on UK mainland orders over £50. Express UK Delivery is £4.12 (1–2 working days). Delivery to selected European countries is £14.99 (5–10 working days). For the Channel Islands, Isle of Man and other destinations, please contact us via WhatsApp before placing your order.",
  },
  {
    q: "How quickly are orders dispatched?",
    a: "Orders are dispatched within 2–4 working days after payment confirmation. Tracking details will be emailed to you once your order has been dispatched.",
  },
  {
    q: "What is your return and exchange policy?",
    a: "Mamica Boutique does not accept voluntary returns. Voluntary exchange requests are only considered within 24 hours of receiving your parcel and require a complete, uncut 360-degree unboxing video starting from the sealed parcel. This does not affect your statutory consumer rights under the Consumer Rights Act 2015 and the Consumer Contracts Regulations 2013.",
  },
  {
    q: "What if I receive a damaged, defective, or incorrect product?",
    a: "Please contact us as soon as possible at mamicaboutique@gmail.com with your order details and any available supporting evidence (photos or an unboxing video). We encourage reporting issues within 24 hours of delivery, though failing to do so does not affect your statutory consumer rights.",
  },
  {
    q: "How do I choose the right size?",
    a: "Click the 'Size Guide' link next to the size selector on any product page. You can switch between inches and centimetres and review garment-specific measurements plus how-to-measure tips.",
  },
  {
    q: "How are payments secured?",
    a: "Live payments are processed using Stripe, a third-party payment service provider. Mamica Boutique does not directly store your full debit or credit card details. Online payment processing is prepared for live Stripe backend connection.",
  },
];

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[820px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Frequently Asked Questions", href: "/faq" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Frequently Asked Questions
          </h1>
        </div>
      </div>

      <div className="max-w-[820px] mx-auto px-5 md:px-10 pt-12 divide-y divide-[#e5ded0] border-b border-[#e5ded0]">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full py-5 flex items-center justify-between text-left gap-4 cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="font-display text-2xl text-[#16201a]">{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#806230] shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <p className="pb-5 text-sm leading-relaxed text-[#474b43]">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
