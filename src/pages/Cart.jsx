import React, { useContext } from "react";
import { AppContext } from "../contextApi/AppContextWrapper";

function Cart() {
  const { cartItems } = useContext(AppContext);
  return (
    <div>
      {cartItems.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <div>
          <h2>Your Cart</h2>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} - ₹{item.original_price || item.min_catalog_price}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Cart;
