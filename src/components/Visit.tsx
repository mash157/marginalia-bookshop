import { asset } from "@/lib/asset";

export function Visit() {
  return (
    <section className="visit" id="visit" data-visit>
      <div className="visit-pic">
        <div className="visit-frame" data-visit-frame>
          <img src={asset("shopfront.webp")} alt="A green-painted independent bookshop framed by flowers and climbing leaves" width="1024" height="1536" loading="lazy" />
        </div>
      </div>
      <div className="visit-copy">
        <p className="eyebrow">A place to linger</p>
        <h2 className="visit-title">Come in. Stay a while.</h2>
        <p className="visit-text">A little bookshop tucked behind a green-painted door. Browse slowly, ask us what we have loved lately, and leave with something unexpected.</p>
        <dl className="visit-facts">
          <div><dt>At the shop</dt><dd>A green door, well-loved shelves, and time to browse</dd></div>
          <div><dt>Opening hours</dt><dd>Every day<br />10 in the morning — 7 in the evening</dd></div>
        </dl>
        <a href="#section-shelf" className="btn is-ghost">Browse the shelf <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
