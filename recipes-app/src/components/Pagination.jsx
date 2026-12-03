export default function Pagination({ page, totalPages, onPageChange, disabled }) {
  return (
    <nav className="pagination" aria-label="Puslapiavimas">
      <button
        type="button"
        className="btn"
        onClick={() => onPageChange(page - 1)}
        disabled={disabled || page <= 1}
      >
        Atgal
      </button>
      <span>
        Puslapis {page} iš {totalPages}
      </span>
      <button
        type="button"
        className="btn"
        onClick={() => onPageChange(page + 1)}
        disabled={disabled || page >= totalPages}
      >
        Kitas
      </button>
    </nav>
  );
}
