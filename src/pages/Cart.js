import React, { useContext } from 'react';
import { Link } from 'react-router-dom';

// Cart context setup
const CartContext = React.createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = React.useState([]);

  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find(i => i.id === item.id);
      if (found) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter(i => i.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

// Cart UI component
function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div style={{
      minHeight: "100vh",
      position: "relative",
      padding: "1.5rem",
      background: "#ffffff",
      overflow: "hidden"
    }}>
      <style>
        {`
          .cart-title {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 1.5rem;
            text-align: center;
            letter-spacing: 1px;
            color: #333;
          }
          .cart-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
          }
          .cart-card {
            display: flex;
            align-items: center;
            background: #f9f9f9;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            padding: 1rem 1.2rem;
            gap: 1.2rem;
            border: 1px solid #ddd;
          }
          .cart-img {
            width: 60px;
            height: 60px;
            border-radius: 10px;
            object-fit: cover;
            background: #fff;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .cart-remove-btn, .cart-clear-btn {
            background: #ff4d4f;
            color: #fff;
            border: none;
            border-radius: 6px;
            padding: 0.3rem 0.8rem;
            font-size: 1rem;
            cursor: pointer;
            margin-left: 0.5rem;
            transition: background 0.2s;
          }
          .cart-remove-btn:hover, .cart-clear-btn:hover {
            background: #ffb347;
          }
          .cart-total {
            font-size: 1.2rem;
            font-weight: 700;
            margin-top: 1.5rem;
            text-align: right;
            color: #333;
          }
          .cart-empty {
            text-align: center;
            font-size: 1.2rem;
            margin: 2rem 0;
            color: #777;
          }
          .cart-clear-btn {
            padding: 0.5rem 1.2rem;
            font-weight: 600;
            margin-top: 1.2rem;
            float: right;
          }
          .checkout-link {
            display: inline-block;
            margin-top: 1rem;
            padding: 0.6rem 1.2rem;
            background: #28a745;
            color: #fff;
            font-weight: 600;
            border-radius: 6px;
            text-decoration: none;
            float: right;
            margin-right: 0.7rem;
          }
          .checkout-link:hover {
            background: #218838;
          }
        `}
      </style>

      <div style={{ position: "relative", zIndex: 2, maxWidth: "700px", margin: "0 auto" }}>
        <div className="cart-title">Cart</div>

        {cart.length === 0 ? (
          <div className="cart-empty">Your cart is empty 🛒</div>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map(item => (
                <li key={item.id} className="cart-card">
                  <img src={item.img} alt={item.name} className="cart-img" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: "#222" }}>{item.name}</div>
                    <div style={{ color: "#555" }}>Qty: {item.qty}</div>
                    <div style={{ color: "#888" }}>₹{item.price} each</div>
                  </div>
                  <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-total">Total: ₹{total}</div>
            <button className="cart-clear-btn" onClick={clearCart}>Clear Cart</button>

            {/* Proceed to Checkout button */}
            <Link to="/checkout" className="checkout-link">
              Proceed to Checkout
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
