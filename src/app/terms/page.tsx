import Link from "next/link";
import { STORE_CONFIG } from "@/config/store";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Official Terms and Conditions governing use of the Mamica Boutique website and online purchases.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[840px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Terms & Conditions", href: "/terms" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#474b43] font-light leading-relaxed">
            Welcome to Mamica Boutique. These Terms and Conditions govern your use of our
            website and the purchase of products from our online store. By accessing our
            website or placing an order, you agree to these Terms and Conditions.
          </p>
        </div>
      </div>

      <div className="max-w-[840px] mx-auto px-5 md:px-10 pt-12 space-y-8 text-[15px] leading-relaxed text-[#474b43]">
        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">1. About Us</h2>
          <p>
            Mamica Boutique is an online fashion boutique committed to providing quality
            fashion products and an enjoyable shopping experience.
          </p>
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
          <h2 className="font-display text-3xl text-[#0b4c25]">2. Product Information</h2>
          <p>
            We make every effort to ensure that all product descriptions, images,
            colours, sizes and prices displayed on our website are accurate. However,
            slight variations in product colours may occur due to photography, lighting
            and individual screen settings.
          </p>
          <p>
            All products are subject to availability. Customers are encouraged to review
            product descriptions, measurements and size guides carefully before placing an
            order.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            3. Pricing and Payments
          </h2>
          <p>
            All prices displayed on our website are in British Pounds Sterling (GBP – £)
            and include applicable taxes where required. Shipping charges will be
            displayed separately during checkout before payment is completed.
          </p>
          <p>
            We reserve the right to update product prices, discounts and promotional
            offers without prior notice. These changes will not affect orders that have
            already been accepted. Payments must be completed using the available
            payment methods at checkout.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            4. Orders and Order Confirmation
          </h2>
          <p>
            Customers are responsible for providing accurate contact information, billing
            details and delivery addresses when placing an order. Once an order is
            placed, customers will receive an order acknowledgement through their
            registered contact details.
          </p>
          <p>
            All orders are subject to payment verification, product availability and
            acceptance by Mamica Boutique. We reserve the right to decline or cancel
            orders for legitimate reasons, including suspected fraudulent activity,
            product unavailability or pricing errors. Where payment has already been
            collected for an order we cannot fulfil, an appropriate refund will be issued.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">5. Order Cancellation</h2>
          <p>
            Customers wishing to cancel or modify an order should contact us as soon as
            possible. We will make reasonable efforts to accommodate order modifications
            before dispatch. Cancellation requests will be handled in accordance with
            applicable consumer protection laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            6. Return, Refund and Exchange Policy
          </h2>
          <h3 className="text-lg font-medium text-[#16201a]">
            Return Policy – No Returns Accepted
          </h3>
          <p>
            Mamica Boutique does not accept voluntary returns. All purchases are subject
            to our exchange policy and applicable statutory consumer rights. Customers are
            advised to carefully review product descriptions, sizes, measurements and
            images before placing an order. Exchanges are only considered within 24 hours
            of receiving the parcel, subject to our exchange policy requirements.
          </p>
          <p>
            This policy does not affect customers&rsquo; statutory rights under UK consumer
            protection laws. Customers generally have the right to cancel eligible online
            purchases within 14 days of receiving their order and have a further 14 days
            to return the products. Eligible refunds will be processed within the
            applicable statutory timeframe, including the original standard delivery
            charge where required. Customers may be responsible for return shipping costs
            for change-of-mind returns where this has been disclosed before purchase.
          </p>
          <p>
            Certain products, including personalised or custom-made products and
            qualifying sealed hygiene-sensitive products that have been opened, may be
            exempt from statutory change-of-mind cancellation rights. These exceptions do
            not affect customers&rsquo; rights regarding faulty, damaged or incorrectly
            supplied products.
          </p>
          <h3 className="text-lg font-medium text-[#16201a] pt-2">Exchange Policy</h3>
          <p>
            Voluntary exchanges are only considered when a request is submitted within 24
            hours of receiving your parcel. To be eligible for a voluntary exchange,
            customers must provide a complete, uncut 360-degree unboxing video, starting
            from the sealed parcel and clearly showing the opening process and the product
            received. Please ensure that the video is:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Continuous and unedited.</li>
            <li>Not trimmed, paused or manipulated.</li>
            <li>Clearly showing all sides of the sealed parcel.</li>
            <li>Clearly showing the complete opening process.</li>
            <li>Clearly showing the product received and any visible issues.</li>
          </ul>
          <p>
            Voluntary exchange requests submitted after 24 hours of delivery or without
            valid video proof may not be accepted. All voluntary exchange requests are
            subject to verification, product availability and approval by Mamica Boutique.
            Customers must contact us before sending any product back for an exchange.
          </p>
          <h3 className="text-lg font-medium text-[#16201a] pt-2">
            Damaged, Defective or Incorrect Products
          </h3>
          <p>
            If you receive a damaged, defective or incorrect product, please contact us as
            soon as possible at{" "}
            <a
              href={`mailto:${STORE_CONFIG.contact.email}`}
              className="underline text-[#0b4c25]"
            >
              {STORE_CONFIG.contact.email}
            </a>{" "}
            with your order details and any available supporting evidence, including
            photographs or an unboxing video. We encourage customers to report such issues
            within 24 hours of delivery. However, failure to report an issue within 24
            hours or provide an unboxing video does not affect your statutory consumer
            rights. Mamica Boutique will provide an appropriate remedy and cover necessary
            return costs where required by law.
          </p>
          <h3 className="text-lg font-medium text-[#16201a] pt-2">
            Statutory Consumer Rights
          </h3>
          <p>
            Nothing in this policy excludes, restricts or overrides your statutory rights
            under applicable consumer protection laws, including the Consumer Rights Act
            2015 and the Consumer Contracts Regulations 2013. By placing an order, you
            acknowledge and agree to our voluntary exchange procedures, subject to your
            statutory rights.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            7. Shipping and Delivery
          </h2>
          <p>
            Mamica Boutique delivers across the United Kingdom and selected European
            countries.
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Standard UK Delivery: £3.29 (2–4 working days)</li>
            <li>Express UK Delivery: £4.12 (1–2 working days)</li>
            <li>Free Standard Delivery on UK mainland orders over £50</li>
            <li>European Delivery: £14.99 (5–10 working days)</li>
          </ul>
          <p>
            Some remote UK postcodes may have limited delivery options or additional
            charges, which will be displayed at checkout. For the Channel Islands, Isle
            of Man and other destinations, please contact us via WhatsApp before placing
            your order. Orders are dispatched within 2–4 working days after payment
            confirmation, and tracking details will be emailed once dispatched. Please
            refer to our{" "}
            <Link href="/shipping" className="underline text-[#0b4c25]">
              Shipping and Delivery Policy
            </Link>{" "}
            for further information.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            8. Promotions and Discounts
          </h2>
          <p>
            Promotional offers and discount codes are subject to their respective terms,
            availability and validity periods. Discount codes cannot be combined with
            other promotional offers unless specifically stated. Mamica Boutique reserves
            the right to modify or discontinue future promotional offers without prior
            notice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            9. Intellectual Property
          </h2>
          <p>
            All website content, including logos, branding, product photographs,
            descriptions, graphics and website designs, is owned by or licensed to Mamica
            Boutique. Unauthorised reproduction, distribution or commercial use of such
            content is prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">10. Website Usage</h2>
          <p>
            Customers must use our website for lawful purposes only. Fraudulent activity,
            unauthorised access, misuse of website content or any activity that interferes
            with the operation or security of our website is prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            11. Limitation of Liability
          </h2>
          <p>
            Mamica Boutique will not be responsible for losses that are not reasonably
            foreseeable or arise from circumstances outside our reasonable control, except
            where liability applies under law. Nothing in these Terms and Conditions
            excludes liability that cannot lawfully be excluded or restricts
            customers&rsquo; statutory rights.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            12. Privacy and Data Protection
          </h2>
          <p>
            Customer information is collected and processed in accordance with our{" "}
            <Link href="/privacy" className="underline text-[#0b4c25]">
              Privacy Policy
            </Link>{" "}
            and applicable data protection laws.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            13. Changes to These Terms
          </h2>
          <p>
            Mamica Boutique reserves the right to update these Terms and Conditions when
            necessary. Any changes will be published on our website and will not
            retrospectively affect existing orders without a lawful basis.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-3xl text-[#0b4c25]">14. Governing Law</h2>
          <p>
            These Terms and Conditions are governed by the laws of England and Wales,
            without restricting any mandatory consumer protections available in the
            customer&rsquo;s country of residence.
          </p>
        </section>

        <section className="space-y-2 pt-6 border-t border-[#ece7db]">
          <h2 className="font-display text-3xl text-[#0b4c25]">15. Contact Us</h2>
          <p>
            For any questions regarding orders, payments, cancellations, exchanges or
            these Terms and Conditions, please contact us.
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
          <p className="pt-2 text-sm">
            Thank you for your understanding, cooperation and support.
          </p>
          <p className="font-display italic text-xl text-[#0b4c25]">
            Wear Your Story. Own Your Style.
          </p>
        </section>
      </div>
    </div>
  );
}
