import './App.css'
import { useState } from 'react';

const api_key = import.meta.env.VITE_API_KEY;

function App() {

  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [selectBook, setSelectBook] = useState(null);

  const SearchBook = async () => {
    if (!query.trim()) return;

    setError("");
    setBooks([]);

    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=12&key=${api_key}`
      );

      if (!res.ok) throw new Error("API error");

      const data = await res.json();
      setBooks(data.items || []);

    } catch (err) {
      setError("Something went wrong!");
    }
  };

  return (
    <>
      <div className="app">

        {/* Header */}
        <div className="header font-bold text-2xl">
          <h1>Book Discovery</h1>
        </div>

        {/* Search */}
        <div className="search">
          <input
            type="text"
            placeholder="Search any book"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
         <button onClick={SearchBook}>Search</button>
        </div>

        {/* Error */}
        {error && <p className="error">{error}</p>}

        {/* Books Grid */}
        <div className="books-grid">
          {books.map((b) => {
            const info = b.volumeInfo;

            return (
              <div
                className="books-card"
                key={b.id}
                onClick={() => setSelectBook(info)}
              >
                <img
                  src={info.imageLinks?.thumbnail || ""}
                  alt={info.title}
                />

                <div className="book-info">
                  <h3>{info.title}</h3>
                  <p>{info.authors?.join(", ") || "Unknown author"}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {selectBook && (
        <div className="overlay">
          <div className="model">

            <button
              className="close"
              onClick={() => setSelectBook(null)}
            >
              X
            </button>

            <div className="mode-body">
              <img
                src={selectBook.imageLinks?.thumbnail || ""}
                alt={selectBook.title}
              />

              <div className="details">
                <h2>{selectBook.title}</h2>
                <span>
                  {selectBook.authors?.join(", ") || "Unknown author"}
                </span>
                <p className="desc">
                  {selectBook.description || "No description available"}
                </p>
              </div>

              <div className="meta">
                <p>Published: {selectBook.publishedDate || "N/A"}</p>
                <p>Pages: {selectBook.pageCount || "N/A"}</p>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default App;
