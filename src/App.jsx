import { useState, useEffect, useRef } from "react";
import BookForm from "./BookForm";
import BookList from "./BookList";

function App() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const savedBooks = JSON.parse(localStorage.getItem("books"));
    if (savedBooks) setBooks(savedBooks);
  }, []);

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = (book) => {
    setBooks([...books, { ...book, id: Date.now() }]);
    titleRef.current.focus();
  };

  const updateBook = (updatedBook) => {
    setBooks(books.map((b) => (b.id === updatedBook.id ? updatedBook : b)));
    setEditBook(null);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

 return (
    <div className="app">
      <h1>Library Book Shelf</h1>

      <BookForm
        addBook={addBook}
        editBook={editBook}
        updateBook={updateBook}
        titleRef={titleRef}
      />

      <BookList
        books={books}
        deleteBook={deleteBook}
        setEditBook={setEditBook}
      />
    </div>
  );
}

export default App;