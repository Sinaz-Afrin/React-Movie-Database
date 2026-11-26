import { useState, useEffect } from "react";

export default function SearchBar({ initialValue, onSearch }) {
  const [text, setText] = useState(initialValue);

  // Keep the box in sync when the URL changes (for example, clearing the search).
  useEffect(() => {
    setText(initialValue);
  }, [initialValue]);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(text.trim());
  }

  return (
    <form className="search" onSubmit={handleSubmit} role="search">
      <input
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search for a movie"
        aria-label="Search for a movie"
      />
      <button type="submit" className="btn">
        Search
      </button>
    </form>
  );
}
