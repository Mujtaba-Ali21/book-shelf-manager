import { useState, useEffect } from "react";

function BookForm({ addBook, editBook, updateBook, titleRef }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    if (editBook) {
      setTitle(editBook.title);
      setAuthor(editBook.author);
    }
  }, [editBook]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editBook) {
      updateBook({ ...editBook, title, author });
    } else {
      addBook({ title, author });
    }

    setTitle("");
    setAuthor("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        placeholder="Book title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />
      <button type="submit">{editBook ? "Update" : "Add"}</button>
    </form>
  );
}

export default BookForm;
