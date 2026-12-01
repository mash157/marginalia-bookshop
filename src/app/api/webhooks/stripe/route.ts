import Stripe from "stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secretKey || !webhookSecret) {
    return Response.json(
      { error: "Stripe environment variables missing" },
      { status: 500 }
    );
  }

  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return Response.json(
      { error: "Missing Stripe signature" },
      { status: 400 }
    );
  }

  const body = await request.text();

  let event: Stripe.Event;

  try {
    const stripe = new Stripe(secretKey);

    event = stripe.webhooks.constructEvent(
      body,
      signature,
      webhookSecret
    );
  } catch (error) {
    console.error("[stripe-webhook] Signature verification failed");

    return Response.json(
      { error: "Invalid webhook signature" },
      { status: 400 }
    );
  }

  console.log("[stripe-webhook] Received:", event.type);

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;

      if (session.payment_status === "paid") {
        console.log("[stripe-webhook] Payment successful:", {
          sessionId: session.id,
          amount: session.amount_total,
          currency: session.currency
        });
      }
      break;
    }

    case "checkout.session.async_payment_succeeded":
      console.log("[stripe-webhook] Delayed payment successful");
      break;

    case "checkout.session.async_payment_failed":
      console.log("[stripe-webhook] Delayed payment failed");
      break;

    case "checkout.session.expired":
      console.log("[stripe-webhook] Session expired");
      break;

    default:
      console.log("[stripe-webhook] Event ignored:", event.type);
  }

  return Response.json({ received: true });
}
