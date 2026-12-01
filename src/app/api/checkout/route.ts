import { NextResponse } from "next/server";
import { BOOKS } from "@/data/books";

export const runtime = "nodejs";

const currency = "usd";
type RequestedItem = { id: number; qty: number };

function getVariant(id: number) {
  for (const book of BOOKS) {
    const variant = book.variants.find((item) => item.id === id);
    if (variant) return { book, variant };
  }
  return null;
}

export async function POST(request: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      { error: "Stripe is not configured yet. Add STRIPE_SECRET_KEY to .env.local, then restart the dev server." },
      { status: 503 },
    );
  }

  let payload: { items?: unknown };
  try {
    payload = await request.json() as { items?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  if (!Array.isArray(payload.items) || payload.items.length === 0 || payload.items.length > 20) {
    return NextResponse.json({ error: "Your bag is empty or contains too many different items." }, { status: 400 });
  }

  const requested = new Map<number, number>();
  for (const raw of payload.items) {
    if (!raw || typeof raw !== "object") {
      return NextResponse.json({ error: "Invalid item in your bag." }, { status: 400 });
    }
    const item = raw as Partial<RequestedItem>;
    const id = Number(item.id);
    const qty = Number(item.qty);
    if (!Number.isInteger(id) || !Number.isInteger(qty) || qty < 1 || qty > 10) {
      return NextResponse.json({ error: "Each quantity must be between 1 and 10." }, { status: 400 });
    }
    const nextQty = (requested.get(id) || 0) + qty;
    if (nextQty > 10) {
      return NextResponse.json({ error: "The maximum quantity for each edition is 10." }, { status: 400 });
    }
    requested.set(id, nextQty);
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("success_url", `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${baseUrl}/checkout/cancel`);
  form.set("billing_address_collection", "auto");
  form.set("customer_creation", "always");
  // Payment methods are selected from the Stripe Dashboard configuration.
  // Do not send payment_method_types: newer Stripe API versions reject it.

  let index = 0;
  for (const [id, qty] of requested) {
    const matched = getVariant(id);
    if (!matched || !matched.variant.available) {
      return NextResponse.json({ error: "One of the selected editions is no longer available." }, { status: 400 });
    }
    const amount = Math.round(Number(matched.variant.price.replace(/[^0-9.]/g, "")) * 100);
    if (!Number.isSafeInteger(amount) || amount < 50) {
      return NextResponse.json({ error: `The price for ${matched.book.title} is invalid for checkout.` }, { status: 400 });
    }

    const prefix = `line_items[${index}]`;
    form.set(`${prefix}[quantity]`, String(qty));
    form.set(`${prefix}[price_data][currency]`, currency);
    form.set(`${prefix}[price_data][unit_amount]`, String(amount));
    form.set(`${prefix}[price_data][product_data][name]`, matched.book.title);
    form.set(`${prefix}[price_data][product_data][description]`, `${matched.variant.title} · ${matched.book.author}`);
    index += 1;
  }

  try {
    const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form,
      cache: "no-store",
    });
    const result = await stripeResponse.json() as { url?: string; error?: { message?: string } };
    if (!stripeResponse.ok || !result.url) {
      console.error("Stripe Checkout Session creation failed:", result.error?.message || stripeResponse.statusText);
      return NextResponse.json({ error: "Stripe could not start checkout. Check your Stripe test keys and try again." }, { status: 502 });
    }
    return NextResponse.json({ url: result.url });
  } catch (error) {
    console.error("Stripe request failed:", error);
    return NextResponse.json({ error: "Unable to connect to Stripe. Please try again." }, { status: 502 });
  }
}
