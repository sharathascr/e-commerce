import React from "react";
import "../styles/Pagination.css";

function Pagination({
  totalProductsCount,
  handlePageChange,
  handlePreviousPage,
  handleNextPage,
  currentPage,
  productsPerPage,
}) {
  const totalPages = Math.ceil(totalProductsCount / productsPerPage); // Calculate total pages
  return (
    <div className="pagination-section">
      <button
        className="pagination-button"
        onClick={handlePreviousPage}
        disabled={currentPage == 1}
      >
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          className={`page-number ${currentPage === i + 1 ? "page-number-active" : ""}`}
          onClick={() => handlePageChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
      <button
        className="pagination-button"
        onClick={handleNextPage}
        disabled={currentPage == totalPages}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
