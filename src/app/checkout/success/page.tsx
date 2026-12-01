import { CheckoutSuccess } from "@/components/CheckoutSuccess";

export const metadata = { title: "Thank you — Marginalia" };
export const dynamic = "force-dynamic";

type StripeSession = {
  payment_status?: string;
  customer_details?: { email?: string | null } | null;
  customer_email?: string | null;
};

async function verifyCheckoutSession(sessionId?: string) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey || !sessionId || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) return null;

  try {
    const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      headers: { Authorization: `Bearer ${secretKey}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const session = await response.json() as StripeSession;
    if (session.payment_status !== "paid") return null;
    return { email: session.customer_details?.email || session.customer_email || null };
  } catch {
    return null;
  }
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  const payment = await verifyCheckoutSession(params.session_id);
  return <CheckoutSuccess verified={!!payment} email={payment?.email || null} />;
}
