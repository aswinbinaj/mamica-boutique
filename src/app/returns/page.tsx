import { STORE_CONFIG } from "@/config/store";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Return, Refund & Exchange Policy",
  description:
    "Mamica Boutique's official Return, Refund and Exchange Policy, including statutory UK consumer rights.",
  path: "/returns",
});

export default function ReturnsPage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[840px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Return, Refund & Exchange Policy", href: "/returns" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Return, Refund and Exchange Policy
          </h1>
        </div>
      </div>

      <div className="max-w-[840px] mx-auto px-5 md:px-10 pt-12 space-y-9 text-[15px] leading-relaxed text-[#474b43]">
        <section className="space-y-3">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            Return Policy – No Returns Accepted
          </h2>
          <p>
            Mamica Boutique does not accept voluntary returns. All purchases are subject
            to our exchange policy and applicable statutory consumer rights.
          </p>
          <p>
            Customers are advised to carefully review product descriptions, sizes,
            measurements and images before placing an order.
          </p>
          <p>
            Exchanges are only considered within 24 hours of receiving the parcel, subject
            to our exchange policy requirements.
          </p>
          <p>
            This policy does not affect customers&rsquo; statutory rights under UK consumer
            protection laws.
          </p>
          <p>
            Customers generally have the right to cancel eligible online purchases within
            14 days of receiving their order and have a further 14 days to return the
            products.
          </p>
          <p>
            Eligible refunds will be processed within the applicable statutory timeframe,
            including the original standard delivery charge where required.
          </p>
          <p>
            Customers may be responsible for return shipping costs for change-of-mind
            returns where this has been disclosed before purchase.
          </p>
          <p>
            Certain products, including personalised or custom-made products and
            qualifying sealed hygiene-sensitive products that have been opened, may be
            exempt from statutory change-of-mind cancellation rights.
          </p>
          <p>
            These exceptions do not affect customers&rsquo; rights regarding faulty,
            damaged or incorrectly supplied products.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-3xl text-[#0b4c25]">Exchange Policy</h2>
          <p>
            Voluntary exchanges are only considered when a request is submitted within{" "}
            <strong>24 hours of receiving your parcel</strong>.
          </p>
          <p>
            To be eligible for a voluntary exchange, customers must provide a complete,
            uncut 360-degree unboxing video, starting from the sealed parcel and clearly
            showing the opening process and the product received.
          </p>
          <p>Please ensure that the video is:</p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Continuous and unedited.</li>
            <li>Not trimmed, paused or manipulated.</li>
            <li>Clearly showing all sides of the sealed parcel.</li>
            <li>Clearly showing the complete opening process.</li>
            <li>Clearly showing the product received and any visible issues.</li>
          </ul>
          <p>
            Voluntary exchange requests submitted after 24 hours of delivery or without
            valid video proof may not be accepted.
          </p>
          <p>
            All voluntary exchange requests are subject to verification, product
            availability and approval by Mamica Boutique.
          </p>
          <p>
            Customers must contact us before sending any product back for an exchange.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            Damaged, Defective or Incorrect Products
          </h2>
          <p>
            If you receive a damaged, defective or incorrect product, please contact us as
            soon as possible at{" "}
            <a
              href={`mailto:${STORE_CONFIG.contact.email}`}
              className="underline text-[#0b4c25]"
            >
              {STORE_CONFIG.contact.email}
            </a>
            .
          </p>
          <p>
            Please provide your order details and any available supporting evidence,
            including photographs or an unboxing video.
          </p>
          <p>
            We encourage customers to report such issues within 24 hours of delivery.
            However, failure to report an issue within 24 hours or provide an unboxing
            video does not affect your statutory consumer rights.
          </p>
          <p>
            Mamica Boutique will provide an appropriate remedy and cover necessary return
            costs where required by law.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#ece7db]">
          <h2 className="font-display text-3xl text-[#0b4c25]">
            Statutory Consumer Rights
          </h2>
          <p>
            Nothing in this policy excludes, restricts or overrides your statutory rights
            under applicable consumer protection laws, including the Consumer Rights Act
            2015 and the Consumer Contracts Regulations 2013.
          </p>
          <p>
            By placing an order, you acknowledge and agree to our voluntary exchange
            procedures, subject to your statutory rights.
          </p>
          <p className="font-display italic text-xl text-[#0b4c25] pt-3">
            Wear Your Story. Own Your Style.
          </p>
        </section>
      </div>
    </div>
  );
}
