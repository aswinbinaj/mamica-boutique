import { STORE_CONFIG } from "@/config/store";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Mamica Boutique collects, uses, stores, and protects your personal information under UK GDPR.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[840px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Privacy Policy", href: "/privacy" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#474b43] font-light leading-relaxed">
            At Mamica Boutique, we respect your privacy and are committed to protecting
            your personal information. This Privacy Policy explains how we collect, use,
            store and protect your information when you visit our website or purchase
            products from our online store.
          </p>
        </div>
      </div>

      <div className="max-w-[840px] mx-auto px-5 md:px-10 pt-12 space-y-8 text-[15px] leading-relaxed text-[#474b43]">
        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">1. About Us</h2>
          <p>
            <strong>Business Name:</strong> Mamica Boutique
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a
              href={`mailto:${STORE_CONFIG.contact.email}`}
              className="underline text-[#0b4c25]"
            >
              {STORE_CONFIG.contact.email}
            </a>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            2. Information We Collect
          </h2>
          <p>
            When you visit our website, create an account, place an order or contact us,
            we may collect the following information:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Full name</li>
            <li>Email address</li>
            <li>Contact number</li>
            <li>Billing and delivery addresses</li>
            <li>Order and purchase information</li>
            <li>Payment-related information</li>
            <li>Website usage and device information</li>
            <li>Communications and customer enquiries</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            3. How We Use Your Information
          </h2>
          <p>We use your personal information to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Process and fulfil your orders.</li>
            <li>Arrange shipping and delivery.</li>
            <li>Send order confirmations and tracking information.</li>
            <li>Provide customer support.</li>
            <li>Process cancellations, refunds and exchanges.</li>
            <li>Improve our website and shopping experience.</li>
            <li>Prevent fraudulent transactions.</li>
            <li>Comply with applicable legal and regulatory requirements.</li>
            <li>Send promotional communications where permitted by law.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            4. Legal Basis for Processing
          </h2>
          <p>
            We process personal information in accordance with applicable UK data
            protection laws, including the UK General Data Protection Regulation (UK GDPR)
            and the Data Protection Act 2018.
          </p>
          <p>Our legal bases for processing may include:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Performance of a contract when processing and delivering orders.</li>
            <li>Compliance with legal obligations.</li>
            <li>
              Legitimate business interests, including fraud prevention and customer
              support.
            </li>
            <li>
              Consent, where required, including certain marketing communications and
              non-essential cookies.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">5. Payment Security</h2>
          <p>
            Payments made through our website are processed using Stripe, a third-party
            payment service provider.
          </p>
          <p>
            Mamica Boutique does not directly store your full debit or credit card
            details.
          </p>
          <p>
            Payment information is processed in accordance with Stripe&rsquo;s applicable
            security and privacy practices. For further information, please visit{" "}
            <a
              href="https://stripe.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#0b4c25]"
            >
              https://stripe.com/privacy
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            6. Sharing Your Information
          </h2>
          <p>
            We may share necessary personal information with trusted third-party service
            providers, including:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Payment processing providers.</li>
            <li>Shipping and delivery service providers.</li>
            <li>Website hosting and technology providers.</li>
            <li>Relevant authorities where disclosure is required by law.</li>
          </ul>
          <p>
            Information is shared only where necessary to provide our services, operate
            our business or comply with legal obligations. We do not sell your personal
            information.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            7. International Data Transfers
          </h2>
          <p>
            Where personal information is processed outside the United Kingdom, we will
            take appropriate steps to ensure that such transfers comply with applicable
            data protection requirements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">8. Cookies</h2>
          <p>
            Our website may use cookies and similar technologies to support website
            functionality, improve your browsing experience and remember your preferences.
            Where required by law, we will obtain your consent before using non-essential
            cookies. You can manage your cookie preferences through the available website
            controls or your browser settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">9. Data Security</h2>
          <p>
            We take reasonable technical and organisational measures to protect personal
            information against unauthorised access, loss, misuse or disclosure. However,
            no method of online transmission or electronic storage can be guaranteed to be
            completely secure.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">10. Data Retention</h2>
          <p>
            We retain personal information only for as long as necessary to fulfil the
            purposes for which it was collected, including order processing, customer
            support, legal obligations and accounting requirements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">11. Your Privacy Rights</h2>
          <p>
            Subject to applicable data protection laws, you may have the right to:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Access your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of your personal information.</li>
            <li>Restrict or object to certain processing activities.</li>
            <li>Request data portability.</li>
            <li>Withdraw consent where processing is based on consent.</li>
            <li>Unsubscribe from marketing communications.</li>
          </ul>
          <p>
            You may exercise these rights by contacting us at{" "}
            <a
              href={`mailto:${STORE_CONFIG.contact.email}`}
              className="underline text-[#0b4c25]"
            >
              {STORE_CONFIG.contact.email}
            </a>
            . You also have the right to lodge a complaint with the Information
            Commissioner&rsquo;s Office (ICO) at{" "}
            <a
              href="https://ico.org.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#0b4c25]"
            >
              https://ico.org.uk/
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            12. Third-Party Websites
          </h2>
          <p>
            Our website may contain links to third-party websites. Mamica Boutique is not
            responsible for the privacy practices or content of external websites. We
            encourage customers to review the privacy policies of any third-party services
            they use.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            13. Changes to This Privacy Policy
          </h2>
          <p>
            We may update this Privacy Policy when necessary to reflect changes in our
            business practices, website functionality or legal requirements. Updated
            versions will be published on our website.
          </p>
        </section>

        <section className="space-y-2 pt-6 border-t border-[#ece7db]">
          <h2 className="font-display text-3xl text-[#0b4c25]">14. Contact Us</h2>
          <p>
            If you have any questions regarding this Privacy Policy or the handling of
            your personal information, please contact us.
          </p>
          <p className="font-medium text-[#16201a]">Mamica Boutique</p>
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
          <p className="font-display italic text-xl text-[#0b4c25] pt-2">
            Wear Your Story. Own Your Style.
          </p>
        </section>
      </div>
    </div>
  );
}
