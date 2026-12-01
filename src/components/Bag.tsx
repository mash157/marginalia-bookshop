"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { BOOKS } from "@/data/books";

type Line = { id: number; qty: number };

export function Bag() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const refresh = () => {
    try { setLines(JSON.parse(localStorage.getItem("marginalia-bag") || "[]") as Line[]); }
    catch { setLines([]); }
  };

  useEffect(() => {
    setReady(true);
    refresh();
    const onOpen = () => setOpen(true);
    const onClose = () => setOpen(false);
    const onCart = () => refresh();
    window.addEventListener("marginalia:bag-open", onOpen);
    window.addEventListener("marginalia:bag-close", onClose);
    window.addEventListener("marginalia:cart", onCart);
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("marginalia:bag-open", onOpen);
      window.removeEventListener("marginalia:bag-close", onClose);
      window.removeEventListener("marginalia:cart", onCart);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", open || !!document.querySelector(".menu.open") || !!document.querySelector(".reader.is-on"));
    return () => document.documentElement.classList.remove("is-locked");
  }, [open]);

  const detailed = useMemo(() => lines.map((line) => {
    const book = BOOKS.find((item) => item.variants.some((variant) => variant.id === line.id));
    const variant = book?.variants.find((item) => item.id === line.id);
    return book && variant ? { book, variant, qty: line.qty } : null;
  }).filter((item): item is NonNullable<typeof item> => item !== null), [lines]);

  const total = detailed.reduce((sum, line) => sum + Number(line.variant.price.replace(/[^0-9.]/g, "")) * line.qty, 0);
  const count = detailed.reduce((sum, line) => sum + line.qty, 0);

  const startCheckout = async () => {
    if (!detailed.length || checkoutBusy) return;
    setCheckoutBusy(true);
    setCheckoutError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: detailed.map((line) => ({ id: line.variant.id, qty: line.qty })) }),
      });
      const result = await response.json() as { url?: string; error?: string };
      if (!response.ok || !result.url) throw new Error(result.error || "Could not start checkout.");
      window.location.assign(result.url);
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : "Could not start checkout. Please try again.");
      setCheckoutBusy(false);
    }
  };

  const update = (id: number, qty: number) => {
    const next = lines.map((line) => line.id === id ? { ...line, qty } : line).filter((line) => line.qty > 0);
    localStorage.setItem("marginalia-bag", JSON.stringify(next));
    setLines(next);
    window.dispatchEvent(new Event("marginalia:cart"));
  };

  return (
    <div className={`bag ${open ? "open" : ""}`} aria-hidden={!open}>
      <button className="bag-veil" aria-label="Close bag" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} />
      <aside role="dialog" aria-modal="true" aria-labelledby="bag-title" inert={!open}>
        <div className="bag-head"><p id="bag-title">Your bag <span className="mono">({ready ? count : 0})</span></p><button type="button" className="cap bag-close" onClick={() => setOpen(false)}>Close</button></div>
        {detailed.length > 0 && <div className="bag-stack" aria-hidden="true">{detailed.slice(-10).map((line, index) => <div className="bag-spine" key={line.variant.id} style={{ "--w": `${78 + (index % 4) * 3}%`, "--h": `${22 + (index % 3) * 3}px`, "--spine": "#52624b" } as CSSProperties}><span>{line.book.title}</span><small>{line.book.author.split(" ").slice(-1)[0]}</small></div>)}</div>}
        <div className="bag-lines">
          {detailed.length ? detailed.map((line) => (
            <div className="bag-line" key={line.variant.id}>
              <div className="bag-pic"><img src={line.book.cover} alt="" width="64" height="96" /></div>
              <div className="bag-line-copy"><div className="top"><p className="serif">{line.book.title}</p><p className="mono">{line.variant.price}</p></div><p className="opts">{line.variant.title}</p>
                <div className="ctl"><button type="button" aria-label="One less" onClick={() => update(line.variant.id, line.qty - 1)}>−</button><span className="mono">{line.qty}</span><button type="button" aria-label="One more" onClick={() => update(line.variant.id, line.qty + 1)}>+</button><button type="button" className="rm" onClick={() => update(line.variant.id, 0)}>Remove</button></div>
              </div>
            </div>
          )) : <p className="bag-empty">Your bag is empty.</p>}
        </div>
        <div className="bag-foot"><div className="bag-total"><span>Subtotal</span><span className="mono">${total.toFixed(2)}</span></div><p className="bag-note">Taxes and shipping, if applicable, are shown at Stripe checkout.</p>{checkoutError && <p className="checkout-error" role="alert">{checkoutError}</p>}<button type="button" className={`btn checkout ${!count ? "is-off" : ""}`} disabled={!count || checkoutBusy} onClick={startCheckout}>{checkoutBusy ? "Opening secure checkout…" : "Checkout"} <span aria-hidden="true">→</span></button><p className="checkout-security">Secure card payment powered by Stripe</p></div>
      </aside>
    </div>
  );
}
