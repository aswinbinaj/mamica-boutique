"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, ShieldAlert, Tag } from "lucide-react";
import { z } from "zod";
import { getCartTotals, useCartStore } from "@/store/cart";
import { useAuthStore } from "@/store/auth";
import { useUIStore } from "@/store/ui";
import { STORE_CONFIG } from "@/config/store";
import { formatPrice } from "@/lib/format";
import { isStripeConfigured, preparePaymentIntent } from "@/lib/stripe";
import { Breadcrumbs } from "@/components/shop/Breadcrumbs";

const checkoutSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(7, "Please enter a contact phone number."),
  firstName: z.string().min(1, "First name is required."),
  lastName: z.string().min(1, "Last name is required."),
  line1: z.string().min(3, "Address line 1 is required."),
  line2: z.string().optional(),
  city: z.string().min(2, "City or town is required."),
  postcode: z.string().min(3, "Postcode is required."),
  country: z.string().min(2, "Country is required."),
  acceptTerms: z.literal(true, {
    message: "Please accept the Terms & Conditions to continue.",
  }),
});

export default function CheckoutPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [promoInput, setPromoInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const items = useCartStore((s) => s.items);
  const promoCode = useCartStore((s) => s.promoCode);
  const deliveryMethodId = useCartStore((s) => s.deliveryMethodId);
  const setDeliveryMethod = useCartStore((s) => s.setDeliveryMethod);
  const applyPromo = useCartStore((s) => s.applyPromo);
  const clearPromo = useCartStore((s) => s.clearPromo);
  const clearCart = useCartStore((s) => s.clearCart);
  const profile = useAuthStore((s) => s.profile);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const addOrder = useAuthStore((s) => s.addOrder);
  const showToast = useUIStore((s) => s.showToast);

  const [form, setForm] = useState({
    email: "",
    phone: "",
    firstName: "",
    lastName: "",
    line1: "",
    line2: "",
    city: "",
    postcode: "",
    country: "United Kingdom",
    billingLine1: "",
    billingCity: "",
    billingPostcode: "",
    acceptTerms: false,
  });

  useEffect(() => {
    setMounted(true);
    if (isAuthenticated) {
      setForm((prev) => ({
        ...prev,
        email: prev.email || profile.email,
        firstName: prev.firstName || profile.firstName,
        lastName: prev.lastName || profile.lastName,
        phone: prev.phone || profile.phone,
      }));
    }
  }, [isAuthenticated, profile]);

  const totals = getCartTotals(items, promoCode, deliveryMethodId);
  const stripeReady = isStripeConfigured();

  const updateField = (key: keyof typeof form, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const key = String(issue.path[0] || "form");
        nextErrors[key] = issue.message;
      });
      setErrors(nextErrors);
      showToast("Please review the highlighted checkout fields.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const intent = await preparePaymentIntent({
        items: items.map((i) => ({
          productId: i.productId,
          variantSku: i.variantSku,
          quantity: i.quantity,
        })),
        deliveryMethodId,
        promoCode: promoCode ?? undefined,
        customerEmail: form.email,
      });

      const orderId = `MB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      addOrder({
        id: orderId,
        createdAt: new Date().toISOString().slice(0, 10),
        status: "Pending Payment Setup",
        customerName: `${form.firstName} ${form.lastName}`.trim(),
        customerEmail: form.email,
        shippingAddress: {
          line1: form.line1,
          line2: form.line2 || undefined,
          city: form.city,
          postcode: form.postcode,
          country: form.country,
        },
        deliveryMethodLabel: `${totals.deliveryOption.label} (${totals.deliveryOption.estimate})`,
        items: items.map((i) => ({
          name: i.name,
          color: i.color,
          size: i.size,
          quantity: i.quantity,
          price: i.price,
          image: i.image,
          slug: i.slug,
        })),
        subtotal: totals.subtotal,
        discount: totals.discount,
        deliveryFee: totals.deliveryFee,
        total: totals.total,
        promoCode,
      });

      showToast(
        intent.mode === "unconfigured"
          ? "Order request saved (no payment charged)."
          : "Proceeding to payment.",
        "info"
      );
      clearCart();
      router.push(`/order-confirmation?order=${encodeURIComponent(orderId)}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (!mounted) return <div className="min-h-[60vh]" />;

  if (items.length === 0) {
    return (
      <div className="max-w-[820px] mx-auto px-5 py-20 text-center">
        <h1 className="font-display text-4xl text-[#16201a]">Your bag is empty</h1>
        <p className="mt-3 text-sm text-[#66695f]">
          Add items to your shopping bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-block px-8 py-3.5 bg-[#0b4c25] text-white text-xs uppercase tracking-[0.22em]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#fbf9f4] min-h-screen pb-20">
      <div className="bg-white border-b border-[#ece7db] py-6">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Bag", href: "/cart" },
              { name: "Checkout", href: "/checkout" },
            ]}
          />
          <div className="mt-3 flex items-center justify-between">
            <h1 className="font-display text-3xl md:text-4xl text-[#16201a]">
              Checkout
            </h1>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#0b4c25]">
              <Lock className="w-3.5 h-3.5" />
              Guest Checkout Enabled
            </span>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-[1320px] mx-auto px-5 md:px-10 pt-10 grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-10"
        noValidate
      >
        {/* Form Left Column */}
        <div className="space-y-8">
          {/* Contact */}
          <section className="bg-white border border-[#e5ded0] p-6 md:p-8 space-y-4">
            <h2 className="font-display text-2xl text-[#0b4c25]">1. Contact Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                  placeholder="you@example.co.uk"
                />
                {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                  placeholder="Enter your contact number"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="bg-white border border-[#e5ded0] p-6 md:p-8 space-y-4">
            <h2 className="font-display text-2xl text-[#0b4c25]">2. Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  First Name *
                </label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                />
                {errors.firstName && <p className="mt-1 text-xs text-red-700">{errors.firstName}</p>}
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  Last Name *
                </label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                />
                {errors.lastName && <p className="mt-1 text-xs text-red-700">{errors.lastName}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  Address Line 1 *
                </label>
                <input
                  type="text"
                  value={form.line1}
                  onChange={(e) => updateField("line1", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                  placeholder="House number and street name"
                />
                {errors.line1 && <p className="mt-1 text-xs text-red-700">{errors.line1}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  Address Line 2 (Optional)
                </label>
                <input
                  type="text"
                  value={form.line2}
                  onChange={(e) => updateField("line2", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  Town / City *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                  placeholder="London"
                />
                {errors.city && <p className="mt-1 text-xs text-red-700">{errors.city}</p>}
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  Postcode *
                </label>
                <input
                  type="text"
                  value={form.postcode}
                  onChange={(e) => updateField("postcode", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                  placeholder="SW1A 1AA"
                />
                {errors.postcode && <p className="mt-1 text-xs text-red-700">{errors.postcode}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                  Country *
                </label>
                <select
                  value={form.country}
                  onChange={(e) => {
                    updateField("country", e.target.value);
                    if (e.target.value === "United Kingdom" && deliveryMethodId === "europe") {
                      setDeliveryMethod("uk-standard");
                    } else if (e.target.value !== "United Kingdom") {
                      setDeliveryMethod("europe");
                    }
                  }}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] bg-white focus:outline-none focus:border-[#0b4c25]"
                >
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Ireland">Ireland</option>
                  <option value="France">France</option>
                  <option value="Germany">Germany</option>
                  <option value="Netherlands">Netherlands</option>
                  <option value="Spain">Spain</option>
                  <option value="Italy">Italy</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-[#ece7db]">
              <label className="inline-flex items-center gap-2.5 text-sm text-[#474b43] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sameAsShipping}
                  onChange={(e) => setSameAsShipping(e.target.checked)}
                  className="accent-[#0b4c25] w-4 h-4"
                />
                <span>Billing address is the same as shipping address</span>
              </label>

              {!sameAsShipping && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                      Billing Address Line 1
                    </label>
                    <input
                      type="text"
                      value={form.billingLine1}
                      onChange={(e) => updateField("billingLine1", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                      City
                    </label>
                    <input
                      type="text"
                      value={form.billingCity}
                      onChange={(e) => updateField("billingCity", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.14em] text-[#474b43] block mb-1.5">
                      Postcode
                    </label>
                    <input
                      type="text"
                      value={form.billingPostcode}
                      onChange={(e) => updateField("billingPostcode", e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#d9d2c3] focus:outline-none focus:border-[#0b4c25]"
                    />
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Delivery Method */}
          <section className="bg-white border border-[#e5ded0] p-6 md:p-8 space-y-4">
            <h2 className="font-display text-2xl text-[#0b4c25]">3. Delivery Method</h2>
            <div className="space-y-2.5">
              {STORE_CONFIG.deliveryOptions.map((option) => {
                const isFree =
                  option.freeOver && totals.afterDiscount >= option.freeOver;
                return (
                  <label
                    key={option.id}
                    className={`flex items-start justify-between gap-4 p-4 border cursor-pointer transition-colors ${
                      deliveryMethodId === option.id
                        ? "border-[#0b4c25] bg-[#fbf9f4]"
                        : "border-[#e5ded0] hover:border-[#b79456]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="delivery-method"
                        checked={deliveryMethodId === option.id}
                        onChange={() => setDeliveryMethod(option.id)}
                        className="mt-1 accent-[#0b4c25]"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#16201a]">
                          {option.label}{" "}
                          <span className="text-xs font-normal text-[#66695f]">
                            ({option.estimate})
                          </span>
                        </p>
                        <p className="text-xs text-[#66695f] mt-0.5">
                          {option.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[#0b4c25] shrink-0">
                      {isFree ? "Free" : formatPrice(option.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Payment Section (Stripe-Ready Architecture) */}
          <section className="bg-white border border-[#e5ded0] p-6 md:p-8 space-y-4">
            <h2 className="font-display text-2xl text-[#0b4c25]">4. Payment</h2>
            {!stripeReady ? (
              <div className="p-4 bg-[#f4f0e8] border border-[#b79456]/60 text-sm text-[#474b43] flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#806230] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="font-medium text-[#16201a]">
                    Stripe Payment Integration Ready — Not Yet Connected
                  </p>
                  <p className="text-xs leading-relaxed">
                    No card details are collected and no payment will be charged on this
                    preview storefront. Once your backend API route creates a Stripe{" "}
                    <code>PaymentIntent</code> and{" "}
                    <code>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> is configured, live card,
                    Apple Pay, and Google Pay fields mount securely here.
                  </p>
                  <p className="text-xs">
                    Submitting this form saves your order as a{" "}
                    <strong>Pending Order Request</strong> in Order History.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-4 border border-[#d9d2c3] text-xs text-[#474b43]">
                Stripe publishable key detected. Connect your backend{" "}
                <code>/api/checkout/create-payment-intent</code> route to mount{" "}
                <code>&lt;PaymentElement /&gt;</code>.
              </div>
            )}

            <div className="pt-2">
              <label className="flex items-start gap-2.5 text-xs text-[#474b43] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={(e) => updateField("acceptTerms", e.target.checked)}
                  className="mt-0.5 accent-[#0b4c25] w-4 h-4"
                />
                <span>
                  I agree to Mamica Boutique&rsquo;s{" "}
                  <Link href="/terms" className="underline text-[#0b4c25]">
                    Terms & Conditions
                  </Link>{" "}
                  and acknowledge the{" "}
                  <Link href="/returns" className="underline text-[#0b4c25]">
                    Return & Exchange Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.acceptTerms && (
                <p className="mt-1.5 text-xs text-red-700">{errors.acceptTerms}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-[#0b4c25] text-white text-xs font-medium uppercase tracking-[0.22em] hover:bg-[#176538] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {submitting
                ? "Saving Order Request..."
                : `Submit Order Request · ${formatPrice(totals.total)}`}
            </button>
          </section>
        </div>

        {/* Order Summary Right Column */}
        <aside className="bg-white border border-[#e5ded0] p-6 md:p-8 h-fit lg:sticky lg:top-24 space-y-6">
          <h2 className="font-display text-2xl text-[#0b4c25]">
            Order Summary ({totals.itemCount})
          </h2>

          <ul className="divide-y divide-[#ece7db] max-h-96 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.variantSku} className="py-3.5 flex gap-3.5">
                <div className="relative w-16 h-20 bg-[#efebe2] shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display text-lg leading-snug text-[#16201a] line-clamp-2">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#66695f]">
                    {item.color} · {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-medium text-[#0b4c25] shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          {promoCode ? (
            <div className="flex items-center justify-between px-3 py-2 bg-[#f4f0e8] border border-[#b79456]/40 text-xs">
              <span className="inline-flex items-center gap-1.5 text-[#0b4c25]">
                <Tag className="w-3.5 h-3.5 text-[#806230]" />
                {promoCode} (−{formatPrice(totals.discount)})
              </span>
              <button
                type="button"
                onClick={clearPromo}
                className="underline text-[#66695f] cursor-pointer"
              >
                Remove
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Discount code"
                className="flex-1 px-3 py-2 text-xs border border-[#d9d2c3] bg-[#fbf9f4] focus:outline-none focus:border-[#0b4c25]"
              />
              <button
                type="button"
                onClick={() => {
                  const res = applyPromo(promoInput);
                  showToast(res.message, res.ok ? "success" : "error");
                  if (res.ok) setPromoInput("");
                }}
                className="px-4 py-2 border border-[#0b4c25] text-[#0b4c25] text-[11px] uppercase tracking-[0.14em] hover:bg-[#0b4c25] hover:text-white cursor-pointer"
              >
                Apply
              </button>
            </div>
          )}

          <div className="space-y-2 pt-4 border-t border-[#ece7db] text-sm">
            <div className="flex justify-between text-[#474b43]">
              <span>Subtotal</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-[#0b4c25]">
                <span>Discount</span>
                <span>−{formatPrice(totals.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#474b43]">
              <span>Delivery</span>
              <span>
                {totals.deliveryFee === 0 ? "Free" : formatPrice(totals.deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#ece7db] text-lg font-medium text-[#16201a]">
              <span>Total ({STORE_CONFIG.currency})</span>
              <span className="text-[#0b4c25]">{formatPrice(totals.total)}</span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
