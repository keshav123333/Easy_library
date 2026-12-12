import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
const books = []

function Dashboard({perpage=10}) {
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

  const openBook = (book) => {
     
  };

  return (
    <div className="app">

      <header>
        <h1>My Library</h1>
        <p>Your personal reading space.</p>
      </header>

      <section className="library">

        <div className="library-top">
          <h2>Books</h2>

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
            <Link
              className="book-card"
              key={book.id}
              to={`/book/${book.id}`}
            >
              <img
                src={book.cover}
                alt={book.title}
              />

              <h3>{book.title}</h3>
              <p>{book.author}</p>

             
            </Link>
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