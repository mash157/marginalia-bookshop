export const metadata = { title: "Checkout cancelled — Marginalia" };

export default function CheckoutCancelPage() {
  return (
    <main className="checkout-result">
      <p className="eyebrow">Your books are still here</p>
      <h1 className="serif">Checkout was cancelled.</h1>
      <p>No payment was taken. Your bag has been kept so you can return whenever you are ready.</p>
      <a className="btn" href="/#top">Return to the bookshop <span aria-hidden="true">→</span></a>
    </main>
  );
}
