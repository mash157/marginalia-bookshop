"use client";

import { useEffect } from "react";

export function CheckoutSuccess({ verified, email }: { verified: boolean; email: string | null }) {
  useEffect(() => {
    if (!verified) return;
    localStorage.removeItem("marginalia-bag");
    window.dispatchEvent(new Event("marginalia:cart"));
  }, [verified]);

  if (!verified) {
    return (
      <main className="checkout-result">
        <p className="eyebrow">A note from the shop</p>
        <h1 className="serif">We couldn’t confirm that payment.</h1>
        <p>Your bag has been kept. Please check your Stripe receipt or return to checkout before trying again.</p>
        <a className="btn" href="/#top">Back to the bookshop <span aria-hidden="true">→</span></a>
      </main>
    );
  }

  return (
    <main className="checkout-result">
      <p className="eyebrow">A little note from the shop</p>
      <h1 className="serif">Thank you for your order.</h1>
      <p>Your payment has been confirmed by Stripe. We hope your new books find a lovely place on your shelf.</p>
      {email && <p className="checkout-email">A receipt was sent to {email}.</p>}
      <a className="btn" href="/">Back to the bookshop <span aria-hidden="true">→</span></a>
    </main>
  );
}
