import { BOOKS, type Book } from "@/data/books";

const fiction = BOOKS.filter((book) => book.lists.includes("fiction"));
const quiet = BOOKS.filter((book) => book.lists.includes("quiet-evenings"));

function ShelfRow({ id, title, description, books }: { id: string; title: string; description: string; books: Book[] }) {
  const json = JSON.stringify(books).replace(/</g, "\\u003c");
  return (
    <div className="gs-row" data-genre>
      <div className="gs-label">
        <h3 className="gs-name">{title}</h3>
        <p className="gs-note">{description}</p>
        <a className="uline gs-all" href="#new-on-table">See all {books.length}</a>
      </div>
      <div className="gs-shelf">
        <div className="gs-books" role="list" aria-label={`${title} books`}>
          <div className="plank" aria-hidden="true" />
        </div>
        <div className="gs-tip" aria-hidden="true" />
      </div>
      <script type="application/json" data-books dangerouslySetInnerHTML={{ __html: json }} />
      <span className="sr">Shelf {id}</span>
    </div>
  );
}

export function GenreShelves() {
  return (
    <section className="gs" id="shelf-by-shelf" aria-labelledby="gs-title">
      <div className="gs-head">
        <p className="eyebrow">Browse the shop</p>
        <h2 className="h2" id="gs-title">Shelf by shelf</h2>
        <p className="gs-text">A few well-loved corners of the shop. Follow a spine, pull a book out, and see where it takes you.</p>
      </div>
      <ShelfRow id="fiction" title="Fiction" description="Novels we press into people’s hands." books={fiction} />
      <ShelfRow id="quiet-evenings" title="For quiet evenings" description="Short, gentle and perfect with tea." books={quiet} />
    </section>
  );
}
