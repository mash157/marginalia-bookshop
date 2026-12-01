"use client";

import { useState, type FormEvent, type CSSProperties } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <footer className="foot" id="footer">
      <div className="foot-in">
        <div className="foot-brand">
          <a href="#top" className="nav-word foot-logo">Marginalia</a>
          <p className="foot-line">An independent bookshop for the curious, the daydreamers, and the almost-finished chapters.</p>
          <div className="foot-social" aria-label="Social links">
            <a href="#visit" aria-label="Contact the shop"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg></a>
            <a href="#footer" aria-label="Instagram"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg></a>
            <a href="#footer" aria-label="Pinterest"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 21a9 9 0 1 0-3.6-.75L10 14m-1.2-4.1c0-2.1 1.3-3.3 3.2-3.3 2.2 0 3.3 1.4 3.3 3.2 0 2.5-1.1 4.8-3.1 4.8-1 0-1.7-.8-1.5-1.8l.6-2.5"/></svg></a>
          </div>
        </div>

        <div className="foot-letters">
          <h3>A letter from the shop</h3>
          <p>New books, small discoveries, and the occasional note from between the shelves. No hurry, no noise.</p>
          {submitted ? (
            <p className="foot-done" role="status">Thank you. This demo signup is ready to be connected to your newsletter service.</p>
          ) : (
            <form className="foot-form" onSubmit={submit}>
              <label className="sr" htmlFor="foot-email">Your email address</label>
              <input id="foot-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
              <button type="submit">Subscribe <span aria-hidden="true">→</span></button>
            </form>
          )}
          <p className="foot-small">By subscribing, you agree to receive occasional letters from Marginalia.</p>
        </div>

        <div className="foot-links">
          <div><p className="cap">The shelves</p><ul><li><a href="#shelf-by-shelf">Fiction</a></li><li><a href="#shelf-by-shelf">Quiet evenings</a></li><li><a href="#new-on-table">New in</a></li><li><a href="#new-on-table">Staff picks</a></li></ul></div>
          <div><p className="cap">The shop</p><ul><li><a href="#visit">Visit us</a></li><li><a href="#visit">Opening hours</a></li><li><a href="#visit">Get in touch</a></li><li><a href="#footer">Our story</a></li></ul></div>
        </div>
      </div>
      <div className="foot-word" data-foot-word aria-label="Marginalia">{Array.from("Marginalia").map((letter, index) => <span key={`${letter}-${index}`} style={{ "--k": index } as CSSProperties}>{letter}</span>)}</div>
      <div className="foot-base">
        <p>© {new Date().getFullYear()} Marginalia Bookshop. Made for readers.</p>
        <div className="fd-local"><span>Independent booksellers · since 1987</span><a href="#top">Back to top ↑</a></div>
        <p className="foot-text">Books worth staying in for.</p>
      </div>
    </footer>
  );
}
