"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      try {
        const lines = JSON.parse(localStorage.getItem("marginalia-bag") || "[]") as { qty: number }[];
        setCount(lines.reduce((sum, item) => sum + item.qty, 0));
      } catch { setCount(0); }
    };
    sync();
    window.addEventListener("marginalia:cart", sync);
    return () => window.removeEventListener("marginalia:cart", sync);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", menuOpen || !!document.querySelector(".bag.open") || !!document.querySelector(".reader.is-on"));
    return () => document.documentElement.classList.remove("is-locked");
  }, [menuOpen]);

  return (
    <div className="site-header">
      <div className="ann" role="region" aria-label="Announcements">
        <div className="ann-track">
          {[0, 1].map((copy) => (
            <ul className="ann-list" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              <li>Free delivery on orders over $40</li>
              <li>Every book wrapped in brown paper</li>
              <li>Readings in the shop every Thursday</li>
            </ul>
          ))}
        </div>
      </div>
      <header className="nav" id="nav">
        <div className="nav-in">
          <div className="nav-left">
            <button className="nav-burger" type="button" aria-expanded={menuOpen} aria-controls="hd-sheet" onClick={() => setMenuOpen(true)}>
              <span aria-hidden="true"><i /><i /><i /></span><b className="cap">Menu</b>
            </button>
            <nav className="nav-links" aria-label="Main menu">
              <a href="#new-on-table">New in</a><a href="#shelf-by-shelf">Fiction</a><a href="#new-on-table">Staff picks</a><a href="#new-on-table">Non-fiction</a>
            </nav>
          </div>
          <a href="/" className="nav-logo"><span className="nav-word">Marginalia</span></a>
          <div className="nav-right">
            <a className="nav-ico" href="#section-shelf" aria-label="Search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg></a>
            <a className="nav-ico account-link" href="#section-shelf" aria-label="Account"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/></svg></a>
            <button className="nav-bag" type="button" data-bag-target aria-label={`Bag, ${count}`} onClick={() => window.dispatchEvent(new Event("marginalia:bag-open"))}>
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M4.5 8h15l-1.2 12.5H5.7L4.5 8Z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg>
              <span className="nav-count" hidden={!count}>{count}</span>
            </button>
          </div>
        </div>
      </header>
      <div className={`menu ${menuOpen ? "open" : ""}`} id="hd-sheet" aria-hidden={!menuOpen}>
        <button type="button" className="menu-veil" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
        <div className="menu-panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="menu-top"><span className="nav-word">Marginalia</span><button type="button" className="hd-menu-close" aria-label="Close" onClick={() => setMenuOpen(false)}>×</button></div>
          <nav aria-label="Menu">
            {[["New in", "#new-on-table"], ["Fiction", "#shelf-by-shelf"], ["Staff picks", "#new-on-table"], ["Non-fiction", "#new-on-table"], ["Visit us", "#visit"]].map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}><i aria-hidden="true"/><span>{label}</span></a>)}
          </nav>
          <div className="menu-foot"><p>An independent bookshop. Open every day, ten till seven.</p><p className="menu-more"><a className="cap" href="#section-shelf" onClick={() => setMenuOpen(false)}>Browse books</a><a className="cap" href="#visit" onClick={() => setMenuOpen(false)}>Visit us</a></p></div>
        </div>
      </div>
    </div>
  );
}
