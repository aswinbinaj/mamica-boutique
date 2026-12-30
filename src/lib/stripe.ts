/**
 * Stripe Integration Architecture (Frontend-Safe Boundary)
 *
 * IMPORTANT: Never place secret keys (`STRIPE_SECRET_KEY`) in client components or
 * `NEXT_PUBLIC_*` environment variables.
 *
 * When connecting the real backend:
 * 1. Create a Next.js Route Handler at `src/app/api/checkout/create-payment-intent/route.ts`
 *    that validates cart items & delivery charges server-side against the database and creates
 *    a Stripe PaymentIntent using the official `stripe` Node SDK.
 * 2. Install `@stripe/stripe-js` and `@stripe/react-stripe-js`.
 * 3. Pass `process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` to `loadStripe(...)`.
 * 4. Confirm the payment inside `<Elements>` using `<PaymentElement />`.
 */

export interface CheckoutPaymentIntentRequest {
  items: Array<{
    productId: string;
    variantSku: string;
    quantity: number;
  }>;
  deliveryMethodId: "uk-standard" | "uk-express" | "europe";
  promoCode?: string;
  customerEmail: string;
}

export interface CheckoutPaymentIntentResponse {
  clientSecret: string | null;
  mode: "unconfigured" | "stripe";
  message: string;
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
}

export async function preparePaymentIntent(
  _payload: CheckoutPaymentIntentRequest
): Promise<CheckoutPaymentIntentResponse> {
  // Backend route is not connected yet — return explicit unconfigured status
  // without simulating a real card payment.
  return {
    clientSecret: null,
    mode: "unconfigured",
    message:
      "Stripe backend integration is not yet connected. Orders can be saved as pending order requests until live payment processing is enabled.",
  };
}
