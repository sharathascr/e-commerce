import React, { useContext, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Products from "../shared-components/Products";
import "../styles/Home.css";
import Pagination from "../shared-components/Pagination";
import { AppContext } from "../contextApi/AppContextWrapper";

const fetchProducts = async () => {
  const response = await fetch("http://localhost:7071/products");

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};

function Home() {
  const { inputValue } = useContext(AppContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage, setProductsPerPage] = useState(8);

  const {
    data: products = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
      product.name.toLowerCase().includes(inputValue.toLowerCase()),
      ),
    [products, inputValue],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / productsPerPage),
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [inputValue, productsPerPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber > totalPages ? totalPages : pageNumber);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  return (
    <div className="home-container">
      <div className="products-per-page-section">
        <label htmlFor="productsPerPage">Products per page:</label>
        <select
          id="productsPerPage"
          value={productsPerPage}
          onChange={(e) => setProductsPerPage(Number(e.target.value))}
        >
          <option value={8}>8</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </div>
      <div className="products-section">
        {isLoading ? (
          <div className="products-state-message">Loading products...</div>
        ) : isError ? (
          <div className="products-state-message">
            {error?.message || "Unable to load products."}
          </div>
        ) : (
          <Products products={paginatedProducts} />
        )}
      </div>

      {!isLoading && !isError && filteredProducts.length > 0 && (
        <Pagination
          totalProductsCount={filteredProducts.length}
          handlePageChange={handlePageChange}
          handlePreviousPage={handlePreviousPage}
          handleNextPage={handleNextPage}
          currentPage={currentPage}
          productsPerPage={productsPerPage}
        />
      )}
    </div>
  );
}

export default Home;
