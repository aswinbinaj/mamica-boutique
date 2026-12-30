import { Sparkles, Lock, Package, MessageSquare } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Sparkles,
    title: "Quality Fabrics",
    subtitle: "Picked for comfort and wear",
  },
  {
    icon: Lock,
    title: "Secure Payments",
    subtitle: "Protected checkout",
  },
  {
    icon: Package,
    title: "Careful Packing",
    subtitle: "Packed with care for transit",
  },
  {
    icon: MessageSquare,
    title: "Customer Support",
    subtitle: "Here to help with your order",
  },
];

export function TrustRow() {
  return (
    <section className="w-full bg-white border-y border-[#ece7db]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-[#ece7db]">
          {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center py-9 md:py-12 px-4 md:px-6"
            >
              <Icon className="w-7 h-7 text-[#b79456] stroke-[1.35] mb-3.5" />
              <h3 className="font-display text-[21px] md:text-[23px] font-normal text-[#16201a]">
                {title}
              </h3>
              <p className="mt-1 text-[12px] md:text-[13px] text-[#66695f] font-light">
                {subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
