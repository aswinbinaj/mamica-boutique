import { Mail, MessageCircle, Phone } from "lucide-react";
import { STORE_CONFIG, getWhatsAppUrl } from "@/config/store";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { ContactForm } from "@/components/info/ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Mamica Boutique via WhatsApp or email for sizing help, delivery queries, and order support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact Us", href: "/contact" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Get in Touch
          </h1>
          <p className="mt-2 text-sm text-[#474b43] font-light max-w-xl">
            Have a question about sizing, saree draping, delivery, or an existing order?
            We&rsquo;re here to help.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 md:px-10 pt-12 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12">
        <div className="space-y-6">
          <div className="bg-[#fbf9f4] border border-[#b79456]/60 p-7 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#806230]">
              Fastest Response
            </p>
            <h2 className="font-display text-3xl text-[#0b4c25]">
              WhatsApp (Preferred)
            </h2>
            <p className="text-sm text-[#474b43] leading-relaxed">
              Reach out directly for quick assistance with sizing, fabric details, colour
              checks, Channel Islands / Isle of Man shipping quotes, or order updates.
            </p>
            <a
              href={getWhatsAppUrl("Hello Mamica Boutique, I would like to get in touch.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-7 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.2em] hover:bg-[#176538]"
            >
              <MessageCircle className="w-4 h-4 text-[#25d366]" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="border border-[#ece7db] p-7 space-y-4 text-sm text-[#474b43]">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#806230] mt-1 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#806230]">
                  Phone / WhatsApp
                </p>
                <a
                  href={STORE_CONFIG.contact.phoneHref}
                  className="text-[#0b4c25] hover:underline"
                >
                  {STORE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#806230] mt-1 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#806230]">Email</p>
                <a
                  href={`mailto:${STORE_CONFIG.contact.email}`}
                  className="text-[#0b4c25] hover:underline"
                >
                  {STORE_CONFIG.contact.email}
                </a>
              </div>
            </div>
            <p className="text-xs italic text-[#66695f] pt-2 border-t border-[#ece7db]">
              Wear Your Story. Own Your Style.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#e5ded0] p-7 md:p-9">
          <h2 className="font-display text-3xl text-[#16201a] mb-2">
            Send a Message
          </h2>
          <p className="text-xs text-[#66695f] mb-6">
            Form submissions are prepared for backend email integration.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
