import { BooksData } from "./books";
import type { CSSProperties } from "react";
import { asset } from "@/lib/asset";

export function ArcHero() {
  return (
    <section id="section-shelf" className="ah" data-arc style={{ "--auto": "0" } as CSSProperties}>
      <h1 className="sr">Marginalia, an independent bookshop</h1>
      <div className="ah-bg wall" aria-hidden="true">
        <div className="ah-photo is-painting"><img src={asset("reading-room.webp")} alt="" width="1536" height="1024" fetchPriority="high" /></div>
        <div className="ah-haze" />
        <div className="shaft" />
        <svg className="leaves" viewBox="0 0 600 600" aria-hidden="true">
          <defs><filter id="leafsoft-shelf"><feGaussianBlur stdDeviation="9" /></filter></defs>
          <g filter="url(#leafsoft-shelf)" fill="#5d5442">
            <g className="leaf-a"><path d="M120 40 C200 90 230 170 180 250 C150 190 100 140 120 40z"/><path d="M200 120 C280 140 330 210 300 290 C260 240 210 200 200 120z"/><path d="M60 160 C120 170 160 240 130 310 C90 270 50 230 60 160z"/></g>
            <g className="leaf-b"><path d="M420 80 C500 120 520 200 470 270 C440 210 400 170 420 80z"/><path d="M500 220 C560 250 580 320 540 380 C510 330 480 290 500 220z"/><path d="M360 200 C420 210 450 280 420 340 C380 300 350 260 360 200z"/></g>
          </g>
        </svg>
        <div className="ah-table" />
        <canvas className="dust" />
      </div>
      <p className="eyebrow ah-eyebrow">Independent booksellers · since 1987</p>
      <div className="ah-main">
        <div className="ah-ring" role="list" aria-label="The shelf"><span className="ah-floor" aria-hidden="true" /></div>
        <div className="ah-info">
          <button type="button" className="ah-arrow" data-dir="-1" aria-label="Previous book"><svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M21 6H1M6 1 1 6l5 5" /></svg></button>
          <div className="ah-cap" aria-live="polite" />
          <button type="button" className="ah-arrow" data-dir="1" aria-label="Next book"><svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M1 6h20M16 1l5 5-5 5" /></svg></button>
        </div>
      </div>
      <div className="ah-line" aria-label="The shelf"><div className="ah-ticks" /><span className="ah-dot" aria-hidden="true" /></div>
      <BooksData />
    </section>
  );
}
