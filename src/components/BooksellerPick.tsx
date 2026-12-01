import type { CSSProperties } from "react";

export function BooksellerPick() {
  return (
    <section className="pick" data-pick aria-labelledby="pick-title">
      <div className="pick-stage">
        <div className="pick-room" aria-hidden="true"><img src="/images/reading-room.webp" alt="" loading="lazy" /></div>
        <div className="pick-book">
          <span className="pick-floor" aria-hidden="true" />
          <div className="pick-spin" />
        </div>
        <div className="pick-copy">
          <p className="eyebrow pick-in" style={{ "--d": 0 } as CSSProperties}>The bookseller’s pick</p>
          <h2 className="h2 pick-in" id="pick-title" style={{ "--d": 1 } as CSSProperties}>The Salt Orchard</h2>
          <p className="pick-author pick-in" style={{ "--d": 2 } as CSSProperties}>Mira Haldane · Wisteria Press</p>
          <p className="pick-note" data-words>Three generations of women, one orchard on a salt marsh, and the summer the sea finally came to collect what it was owed. A luminous story about the things we inherit, the things we leave behind, and the roots that keep finding their way home.</p>
          <p className="pick-sign" data-sign>— A note from the booksellers</p>
          <div className="pick-buy" data-buy>
            <span className="pick-price">$18.00</span>
            <button type="button" className="btn" data-add-id="4001">Add to bag <span aria-hidden="true">→</span></button>
            <button type="button" className="uline" data-pick-read>Read the first line</button>
          </div>
        </div>
      </div>
    </section>
  );
}
