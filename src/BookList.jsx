function BookList({ books, deleteBook, setEditBook }) {
  if (books.length === 0) {
    return <p className="empty">No books added.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <div key={book.id} className="book-item">
          <div className="book-info">
            <strong>{book.title}</strong> — {book.author}
          </div>

          <div className="actions">
            <button onClick={() => setEditBook(book)}>Edit</button>
            <button onClick={() => deleteBook(book.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BookList;
