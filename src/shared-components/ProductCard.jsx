import React, { useContext } from "react";
import "../styles/ProductCard.css";
import { AppContext } from "../contextApi/AppContextWrapper";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { setCartItems } = useContext(AppContext);

  const navigateToProductDetails = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = () => {
    setCartItems((prevItems) => [...prevItems, product]);
  };

  return (
    <div
      className="product-card"
      role="button"
      tabIndex={0}
      onClick={navigateToProductDetails}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          navigateToProductDetails();
        }
      }}
    >
      <img
        src={product.product_images[0].url}
        alt={product.name}
        className="product-image"
      />
      <h3 className="product-name">
        {product.name.length > 20
          ? `${product.name.substring(0, 20)}...`
          : product.name}
      </h3>

      <p className="product-price">
        Rs. {product.original_price || product.min_catalog_price}
      </p>
      <p className="product-rating">
        {product?.catalog_reviews_summary?.average_rating
          ? `Rating ${product.catalog_reviews_summary.average_rating}`
          : "No rating"}
      </p>
      <button
        className="add-to-cart-button"
        onClick={(event) => {
          event.stopPropagation();
          handleAddToCart();
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
