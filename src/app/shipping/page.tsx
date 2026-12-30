import { Clock, Globe, MessageCircle, Truck } from "lucide-react";
import { STORE_CONFIG, getWhatsAppUrl } from "@/config/store";
import { formatPrice } from "@/lib/format";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shipping & Delivery Policy",
  description:
    "Mamica Boutique UK & European delivery charges, dispatch times, and free UK mainland shipping over £50.",
  path: "/shipping",
});

export default function ShippingPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[920px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Shipping & Delivery", href: "/shipping" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Shipping and Delivery Policy
          </h1>
          <p className="mt-2.5 text-sm md:text-base text-[#474b43] font-light leading-relaxed max-w-2xl">
            At Mamica Boutique, we aim to provide a smooth and reliable delivery
            experience for our customers. We deliver across the United Kingdom and
            selected European countries.
          </p>
        </div>
      </div>

      <div className="max-w-[920px] mx-auto px-5 md:px-10 pt-12 space-y-12">
        {/* Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#fbf9f4] border border-[#e5ded0] p-6">
            <Clock className="w-6 h-6 text-[#b79456] stroke-[1.4] mb-3" />
            <h2 className="font-display text-2xl text-[#0b4c25]">Dispatch Time</h2>
            <p className="mt-1.5 text-sm text-[#474b43]">
              Orders are dispatched within <strong>2–4 working days</strong> after payment
              confirmation.
            </p>
          </div>
          <div className="bg-[#fbf9f4] border border-[#e5ded0] p-6">
            <Truck className="w-6 h-6 text-[#b79456] stroke-[1.4] mb-3" />
            <h2 className="font-display text-2xl text-[#0b4c25]">Free Standard Delivery</h2>
            <p className="mt-1.5 text-sm text-[#474b43]">
              <strong>FREE</strong> Standard Delivery on UK mainland orders over{" "}
              <strong>£50</strong>.
            </p>
          </div>
          <div className="bg-[#fbf9f4] border border-[#e5ded0] p-6">
            <Globe className="w-6 h-6 text-[#b79456] stroke-[1.4] mb-3" />
            <h2 className="font-display text-2xl text-[#0b4c25]">European Delivery</h2>
            <p className="mt-1.5 text-sm text-[#474b43]">
              Delivery to selected European countries at{" "}
              <strong>{formatPrice(14.99)}</strong> (5–10 working days).
            </p>
          </div>
        </div>

        {/* Summary Table */}
        <div className="overflow-x-auto border border-[#e5ded0]">
          <table className="w-full text-left border-collapse min-w-[480px]">
            <thead>
              <tr className="bg-[#0b4c25] text-[#ebd09d] text-xs uppercase tracking-[0.14em]">
                <th className="py-3.5 px-5 font-medium">Delivery Option</th>
                <th className="py-3.5 px-5 font-medium">Estimated Delivery Time</th>
                <th className="py-3.5 px-5 font-medium">Delivery Charge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ece7db] text-sm text-[#16201a]">
              {STORE_CONFIG.deliveryOptions.map((opt) => (
                <tr key={opt.id}>
                  <td className="py-4 px-5 font-medium">{opt.label}</td>
                  <td className="py-4 px-5 text-[#474b43]">{opt.estimate}</td>
                  <td className="py-4 px-5 text-[#0b4c25] font-medium">
                    {opt.freeOver
                      ? `${formatPrice(opt.price)} (Free on UK mainland orders over £${opt.freeOver})`
                      : formatPrice(opt.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Official Policy Sections */}
        <div className="space-y-8 text-[15px] leading-relaxed text-[#474b43]">
          <section className="space-y-3">
            <h2 className="font-display text-3xl text-[#0b4c25]">1. UK Delivery</h2>
            <div className="space-y-2 pl-4 border-l-2 border-[#b79456]/60">
              <p>
                <strong>Standard UK Delivery:</strong> Delivery charge: £3.29. Estimated
                delivery time: 2–4 working days.
              </p>
              <p>
                <strong>Express UK Delivery:</strong> Delivery charge: £4.12. Estimated
                delivery time: 1–2 working days.
              </p>
              <p>
                <strong>Free Standard Delivery:</strong> FREE Standard Delivery on UK
                mainland orders over £50.
              </p>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-3xl text-[#0b4c25]">
              2. Remote UK Locations
            </h2>
            <p>
              Some remote UK postcodes may have limited delivery options or additional
              delivery charges. Any applicable additional charges or delivery restrictions
              will be displayed at checkout.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-3xl text-[#0b4c25]">3. European Delivery</h2>
            <p>
              <strong>Europe:</strong> Delivery charge: £14.99. Estimated delivery time:
              5–10 working days. Delivery is available to selected European countries.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-3xl text-[#0b4c25]">
              4. Other Delivery Destinations
            </h2>
            <p>
              For deliveries to the Channel Islands, Isle of Man and other destinations,
              please contact us via WhatsApp before placing your order.
            </p>
            <a
              href={getWhatsAppUrl(
                "Hello Mamica Boutique, I'd like to check delivery availability and charges for my location."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#0b4c25] hover:text-[#806230]"
            >
              <MessageCircle className="w-4 h-4 text-[#25d366]" />
              Enquire via WhatsApp
            </a>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-3xl text-[#0b4c25]">
              5. Order Processing and Dispatch
            </h2>
            <p>
              Orders are dispatched within 2–4 working days after payment confirmation.
              Tracking details will be emailed to customers once their orders have been
              dispatched.
            </p>
          </section>

          <section className="space-y-2 pt-6 border-t border-[#ece7db]">
            <h2 className="font-display text-3xl text-[#0b4c25]">6. Contact Us</h2>
            <p>
              For any questions regarding shipping, delivery or order tracking, please
              contact us.
            </p>
            <p className="text-[#16201a] font-medium">Mamica Boutique</p>
            <p>
              Phone / WhatsApp:{" "}
              <a
                href={STORE_CONFIG.contact.phoneHref}
                className="underline text-[#0b4c25]"
              >
                {STORE_CONFIG.contact.phoneDisplay}
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${STORE_CONFIG.contact.email}`}
                className="underline text-[#0b4c25]"
              >
                {STORE_CONFIG.contact.email}
              </a>
            </p>
            <p className="pt-2 text-sm">Thank you for shopping with Mamica Boutique!</p>
            <p className="font-display italic text-xl text-[#0b4c25]">
              Wear Your Story. Own Your Style.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
