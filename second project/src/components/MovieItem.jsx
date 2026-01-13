export default function MovieItem({ movie, toggleWatched, deleteMovie }) {
  return (
    <div className="movie-item">
      <strong>{movie.title}</strong> ({movie.genre}) <br />
      Status: {movie.watched ? "Watched ✅" : "Unwatched ⏳"}

      <div className="movie-actions">
        <button className="toggle-btn" onClick={() => toggleWatched(movie.id)}>
          See
        </button>
        <button className="delete-btn" onClick={() => deleteMovie(movie.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
