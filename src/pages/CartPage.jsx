import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import "./CartPage.css";

const CartPage = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  return (
    <div className="cart-page">
      <h1>Savatchangiz</h1>
      {cartItems.length === 0 ? (
        <p>Savatcha bo'sh!</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.cartId} className="cart-item">
              <img src={item.avatar} alt={item.brand} />
              <div>
                <h2>{item.brand}</h2>
                <p>{item.model}</p>
                <p>{item.price}</p>
              </div>
              <button onClick={() => removeFromCart(item.cartId)}>
                O'chirish
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CartPage;
