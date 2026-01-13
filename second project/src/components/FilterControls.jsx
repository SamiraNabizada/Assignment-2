export default function FilterControls({ filter, setFilter }) {
  return (
    <div className="card filters">
      {["All", "Watched", "Unwatched"].map(f => (
        <button
          key={f}
          onClick={() => setFilter(f)}
        className={filter === f ? "active" : ""}
>
          {f}
        </button>
      ))}
    </div>
  );
}
