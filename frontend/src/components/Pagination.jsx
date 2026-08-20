import React from 'react';

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination) return null;

  const {
    currentPage,
    totalPages,
    total,
    hasNextPage,
    hasPrevPage,
  } = pagination;

  return (
    <nav className="pagination" aria-label="Product pagination">
      <span className="pagination-info">
        Page {currentPage} of {totalPages} ({total} total)
      </span>

      <div className="pagination-controls">
        <button
          type="button"
          className="pagination-button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevPage}
          aria-label="Go to previous page"
        >
          ← Prev
        </button>

        <span className="pagination-current" aria-current="page">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          className="pagination-button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage}
          aria-label="Go to next page"
        >
          Next →
        </button>
      </div>
    </nav>
  );
}
