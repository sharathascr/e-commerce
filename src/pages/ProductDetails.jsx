import { use, useContext, useEffect, useState } from "react";
import "../styles/ProductDetails.css";
import { useParams } from "react-router-dom";
import { AppContext } from "../contextApi/AppContextWrapper";

function ProductDetails() {
  const { id } = useParams();
  const { setCartItems } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  useEffect(() => {
    //fetch product details using id
    const fetchProductDetails = async () => {
      try {
        const response = await fetch(`http://localhost:7071/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product details:", error);
      }
    };
    fetchProductDetails();
  }, []);
  return (
    <div>
      <h2>Product Details</h2>
      {product ? (
        <div className="product-details-section">
          <img
            src={product.product_images[0].url}
            alt={product.name}
            className="product-details-image"
          />
          <div className="product-details-info">
            <h3>{product.name}</h3>
            <p>Price: ₹{product.original_price || product.min_catalog_price}</p>
            <p>
              Rating: ⭐{" "}
              {product?.catalog_reviews_summary?.average_rating || "No rating"}
            </p>
            <p>{product.description}</p>
            <button
              className="add-to-cart-button"
              onClick={() => setCartItems((prev) => [...prev, product])}
            >
              Add to Cart
            </button>
          </div>
        </div>
      ) : (
        <p>Loading product details...</p>
      )}
    </div>
  );
}

export default ProductDetails;
