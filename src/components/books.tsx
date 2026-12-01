import { BOOKS, type Book } from "@/data/books";

export function BooksData() {
  const json = JSON.stringify(BOOKS).replace(/</g, "\\u003c");
  return <script type="application/json" data-books dangerouslySetInnerHTML={{ __html: json }} />;
}

export function BookGrid({ books = BOOKS }: { books?: Book[] }) {
  return (
    <div className="book-grid">
      {books.map((book) => (
        <article className="bc" key={book.handle}>
          <div className="bc-pic"><img src={book.cover} alt={`${book.title} cover`} loading="lazy" /></div>
          <div className="bc-txt"><h3 className="bc-title">{book.title}</h3><p className="bc-author">{book.author}</p><p className="bc-price">{book.price}</p></div>
        </article>
      ))}
    </div>
  );
}
