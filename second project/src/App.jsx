import { useState } from "react";
import AddMovieForm from "./components/AddMovieForm";
import FilterControls from "./components/FilterControls";
import MovieList from "./components/MovieList";
import Summary from "./components/Summary";
import "./App.css";


export default function App() {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("All");

  const addMovie = (movie) => {
    setMovies(prev => [...prev, movie]);
  };

  const toggleWatched = (id) => {
    setMovies(prev =>
      prev.map(m =>
        m.id === id ? { ...m, watched: !m.watched } : m
      )
    );
  };

  const deleteMovie = (id) => {
    setMovies(prev => prev.filter(m => m.id !== id));
  };

  const filteredMovies = movies.filter(m => {
    if (filter === "Watched") return m.watched;
    if (filter === "Unwatched") return !m.watched;
    return true;
  });

  return (
    <div className="app">
      <h1>🎬 Movie Watchlist</h1>

      <AddMovieForm addMovie={addMovie} />
      <FilterControls filter={filter} setFilter={setFilter} />
      <MovieList
        movies={filteredMovies}
        toggleWatched={toggleWatched}
        deleteMovie={deleteMovie}
      />
      <Summary movies={movies} />
    </div>
  );
}
