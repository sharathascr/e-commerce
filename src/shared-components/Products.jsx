import React from "react";
import ProductCard from "./ProductCard";
import "../styles/Home.css";

function Products({ products }) {
  if (products.length === 0) {
    return <p className="products-state-message">No products found.</p>;
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default Products;
