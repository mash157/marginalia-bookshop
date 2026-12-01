import { BOOKS, type Book } from "@/data/books";
import type { CSSProperties } from "react";

function BookCard({ book, index }: { book: Book; index: number }) {
  const many = book.variants.length > 1;
  const json = JSON.stringify(book);
  const surname = book.author.trim().split(/\s+/).pop();
  return (
    <article className="bc" data-reveal data-book={json} style={{ "--k": index % 4 } as CSSProperties}>
      <button className="bc-pic" type="button" data-read aria-label={`Read the first line of ${book.title}`}>
        <div className="book is-card" style={{ "--r": book.ratio, "--th": 0.12 } as CSSProperties} data-book3d>
          <div className="shadow" aria-hidden="true" />
          <div className="face-back">{book.back ? <img src={book.back} alt="" loading="lazy" /> : null}</div>
          <div className="face-pages" /><div className="face-top" />
          <div className="face-spine"><span className="sm">M</span><span className="st">{book.title}</span><span className="sa">{surname}</span></div>
          <div className="face-front"><img src={book.cover} alt={`${book.title} cover`} loading="lazy" /></div>
        </div>
      </button>
      <div className="bc-txt">
        <h3 className="bc-title"><button type="button" data-read>{book.title}</button></h3>
        <p className="bc-author">{book.author}</p>
        <p className="bc-price">{many ? "From " : ""}{book.price}{book.compare ? <s>{book.compare}</s> : null}</p>
      </div>
      <div className="bc-act">
        <button type="button" className="bc-read" data-read>First line</button>
        {many
          ? <button type="button" className="bc-add" data-read>Formats</button>
          : <button type="button" className="bc-add" data-add-id={book.variants[0]?.id ?? book.id}>Add</button>}
      </div>
    </article>
  );
}

export function NewOnTable() {
  return (
    <section className="fb" id="new-on-table" aria-labelledby="fb-title">
      <div className="fb-head">
        <div>
          <p className="eyebrow">Just in</p>
          <h2 className="h2" id="fb-title">New on the table</h2>
        </div>
        <a className="uline" href="#new-on-table-grid">See all {BOOKS.length}</a>
      </div>
      <div className="book-grid" id="new-on-table-grid">
        {BOOKS.map((book, index) => <BookCard key={book.handle} book={book} index={index} />)}
      </div>
    </section>
  );
}
