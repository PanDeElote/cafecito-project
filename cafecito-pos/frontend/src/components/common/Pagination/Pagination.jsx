import Button from "../Button/Button";
import "./Pagination.css";

export default function Pagination({
  page = 1,
  totalPages = 1,
  onPrevious,
  onNext,
  className = "",
}) {
  const isFirstPage = page <= 1;
  const isLastPage = page >= totalPages;

  return (
    <nav
      className={`pagination ${className}`.trim()}
      aria-label="Pagination"
    >
      <Button
        variant="secondary"
        disabled={isFirstPage}
        onClick={onPrevious}
      >
        Previous
      </Button>

      <span
        className="pagination-info"
        aria-live="polite"
      >
        Page {page} of {Math.max(totalPages, 1)}
      </span>

      <Button
        variant="secondary"
        disabled={isLastPage}
        onClick={onNext}
      >
        Next
      </Button>
    </nav>
  );
}