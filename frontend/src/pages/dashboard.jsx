import React, { useEffect, useState } from "react";
import axios from "axios";
const books = []

function Dashboard(){
const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  let categories=[]

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  useEffect(async ()=>{
    const fetchBooks= await axios.get();
    books.push(...fetchBooks.data.book)
   categories = [
        "All",
        ...new Set(books.map((book) => book.category)),
      ];



  })

  const openBook = (pdf) => {
    window.open(pdf, "_blank");
  };

  return (
    <div className="app">

      <header>
        <h1>My Library</h1>
        <p>Your personal reading space.</p>
      </header>

      <section className="library">

        <div className="library-top">
          <h2>My Books</h2>

          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="book-grid">

          {filteredBooks.map((book) => (
            <div
              className="book-card"
              key={book.id}
              onClick={() => openBook(book.pdf)}
            >
              <img
                src={book.cover}
                alt={book.title}
              />

              <h3>{book.title}</h3>
              <p>{book.author}</p>

              <button>Read Book</button>
            </div>
          ))}

        </div>

        {filteredBooks.length === 0 && (
          <p>No books found.</p>
        )}

      </section>

    </div>
  );
}

export default Dashboard;