import { useState } from "react";

export default function AddMovieForm({ addMovie }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addMovie({
      id: crypto.randomUUID(),
      title,
      genre,
      watched: false
    });

    setTitle("");
    setGenre("Action");
  };

  return (
    <form className="card" onSubmit={submitHandler}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Movie title"
      />

      <select
        value={genre}
        onChange={e => setGenre(e.target.value)}
      >
        <option>Action</option>
        <option>Drama</option>
        <option>Comedy</option>
        <option>Romantic</option>
      </select>

      <button>Add Movie</button>
    </form>
  );
}
