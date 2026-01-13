import MovieItem from "./MovieItem";

export default function MovieList({ movies, toggleWatched, deleteMovie }) {
  if (movies.length === 0) {
    return <p className="empty">No movies found. Add one!</p>;
  }

  return (
    <div>
      {movies.map(movie => (
        <MovieItem
          key={movie.id}
          movie={movie}
          toggleWatched={toggleWatched}
          deleteMovie={deleteMovie}
        />
      ))}
    </div>
  );
}
