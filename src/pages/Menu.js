import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from './Cart'; 


const menuData = {
  1: [
    { id: 1, name: "Margherita Pizza", price: 500, category: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Pepperoni Pizza", price: 700, category: "Pizza", img: "https://plus.unsplash.com/premium_photo-1733259709671-9dbf22bf02cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVwcGFyb25pJTIwcGl6emF8ZW58MHx8MHx8fDA%3D" },
    { id: 3, name: "Garlic Bread", price: 200, category: "Sides", img: "https://media.istockphoto.com/id/1181825866/photo/garlic-bread-on-rustic-wooden-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=KO_SSyJgMMDvR4uOmAxDpS0Kflhtg92yUYk4LYgIRd8=" },
  ],
  2: [
    { id: 4, name: "California Roll", price: 300, category: "Sushi", img: "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q0FMSUZPUk5JQSUyMFJPTEx8ZW58MHx8MHx8fDA%3D" },
    { id: 5, name: "Salmon Nigiri", price: 900, category: "Sushi", img: "https://images.unsplash.com/photo-1735315050688-010b5b548054?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c2FsbW9uJTIwbmlnaXJpfGVufDB8fDB8fHww" },
    { id: 6, name: "Miso Soup", price: 340, category: "Soup", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80" },
  ],
  3: [
    { id: 7, name: "Classic Burger", price: 400, category: "Burger", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80" },
    { id: 8, name: "Cheese Fries", price: 250, category: "Sides", img: "https://images.unsplash.com/photo-1593079781310-73b62303509a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNoZXNzeSUyMGZyaWVzfGVufDB8fDB8fHww" },
    { id: 9, name: "Chocolate Shake", price: 150, category: "Drinks", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hvY2xhdGUlMjBzaGFrZXxlbnwwfHwwfHx8MA%3D%3D" },
  ],
  4: [
    { id: 10, name: "idli", price: 50, category: "Tiffin", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aWRsaXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 11, name: "Masala Dosa", price: 70, category: "Tiffin", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFzYWxhJTIwZG9zYXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 12, name: "vada", price: 60, category: "Tiffin", img: "https://images.unsplash.com/photo-1730191843435-073792ba22bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmFkYXxlbnwwfHwwfHx8MA%3D%3D"},
   ],
    5: [
    { id: 13, name: "chicken biryani", price: 200, category: "Lunch", img: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 14, name: "Non-Veg Mandi", price: 250, category: "Lunch", img: "https://images.unsplash.com/photo-1697276063790-a68a966b12f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJpcnlhbml8ZW58MHx8MHx8fDA%3D" },
    { id: 15, name: "veg biryani", price: 150, category: "Lunch", img: "https://media.istockphoto.com/id/1363306842/photo/veg-biryani.webp?a=1&b=1&s=612x612&w=0&k=20&c=NY0dFe6EYp8gzwScz7YMth2qFMxwwW6QeP0DNKqCEWo="},
    { id: 16, name: "egg biryani", price: 150, category: "Lunch", img: "https://media.istockphoto.com/id/533977506/photo/egg-biryani-or-anda-biryani-using-basmati-rice-and-spices.webp?a=1&b=1&s=612x612&w=0&k=20&c=SS4shMn0i4Qx0cY7Mb2zvsS06jw_tEvk6NsvaSJUjS0="},

   ],
    6: [
    { id: 17, name: "cold coffee", price: 200, category: "Drinks", img: "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29sZCUyMGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 18, name: "mojito", price: 100, category: "Drinks", img: "https://plus.unsplash.com/premium_photo-1722194069219-16ec49c08625?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW9qaXRvfGVufDB8fDB8fHww" },
    { id: 19, name: "blue lagoon", price: 150, category: "Drinks", img: "https://media.istockphoto.com/id/1311269458/photo/blue-lagoon-cocktail.webp?a=1&b=1&s=612x612&w=0&k=20&c=E8AFdxgjB0SLh7UaT_uQVBC6pPZ6kx4Fo1j4zp7OJec="},
    { id: 20, name: "Cappacuino", price: 150, category: "Drinks", img: "https://media.istockphoto.com/id/585169826/photo/cafe-latte.webp?a=1&b=1&s=612x612&w=0&k=20&c=Q1y-RXyAUNayYNn2LkbdQud6jUaxZ9UQOXZJ7ZObWsM="},

   ],

    7: [
    { id: 21, name: "croissant", price: 200, category: "bakery", img: "https://images.unsplash.com/photo-1691480162735-9b91238080f6?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 22, name: "cupcakes", price: 250, category: "bakery", img: "https://plus.unsplash.com/premium_photo-1664392160427-acb0d553ac06?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFrZXJ5JTIwaXRlbXN8ZW58MHx8MHx8fDA%3D" },
    { id: 23, name: "donut", price: 150, category: "", img: "https://images.unsplash.com/photo-1734772881875-26f2a3619406?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJha2VyeSUyMGl0ZW1zfGVufDB8fDB8fHww"},
    { id: 24, name: "biscoff pastry", price: 150, category: "", img: "https://media.istockphoto.com/id/2208982579/photo/delicious-caramel-biscoff-cheesecake-decorated-with-biscuits-on-wooden-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=KCvx2tBvQh9jzSO6UI9w2MeeOL9OXQHtZhMwF1O4hqk="},

   ],

    8: [
    { id: 25, name: "burrito", price: 200, category: "", img: "https://media.istockphoto.com/id/174752905/photo/take-out-burrito.webp?a=1&b=1&s=612x612&w=0&k=20&c=y_XMMAx_Opu0pBl4Q-MOzedPApRJrFwvPm9VqrP_EFE=" },
    { id: 26, name: "Tacos", price: 250, category: "", img: "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dGFjb3N8ZW58MHx8MHx8fDA%3D" },
    { id: 27, name: "tosatadas", price: 150, category: "", img: "https://media.istockphoto.com/id/2220995526/photo/a-vibrant-display-of-tostadas-topped-with-avocado-beans-fried-onions-and-sauces-served-on-a.webp?a=1&b=1&s=612x612&w=0&k=20&c=D7pE__psPqLvChVOdFo6I5RW2_wN7TfEl7pXhduKKoE="},
    { id: 28, name: "tamales", price: 150, category: "", img: "https://plus.unsplash.com/premium_photo-1661367926799-1daa093587ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGFtYWxlc3xlbnwwfHwwfHx8MA%3D%3D"},

   ]

};

function Menu() {
  const { id } = useParams();
  const items = menuData[id] || [];
  const { cart, addToCart } = useCart(); 
  const [showPrompt, setShowPrompt] = useState(false);


  const cartCount = cart.reduce((total, item) => total + item.qty, 0);

  const handleAddToCart = (item) => {
    addToCart(item); 
    setShowPrompt(true);
    setTimeout(() => setShowPrompt(false), 1200);
  };

  return (
    <div>
      <style>
{`
  .add-to-cart-btn {
    width: 100%;
    padding: 10px 16px;
    background: linear-gradient(135deg, #ff4d4f, #ff7875);
    border: none;
    color: white;
    font-weight: bold;
    font-size: 1rem;
    border-radius: 8px;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.3s ease;
    box-shadow: 0 4px 10px rgba(255, 77, 79, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .add-to-cart-btn:hover {
    transform: translateY(-2px) scale(1.03);
    box-shadow: 0 6px 14px rgba(255, 77, 79, 0.4);
  }

  .add-to-cart-btn:active {
    transform: scale(0.98);
    box-shadow: 0 2px 6px rgba(255, 77, 79, 0.3);
  }
`}
</style>

      <h2 style={{ color: "#ff4d4f" }}>Menu</h2>
      <div style={{ marginBottom: "1rem", fontWeight: "bold" }}>
        Items in Cart: <span style={{ color: "#ff4d4f" }}>{cartCount}</span>
      </div>
      {showPrompt && (
        <div style={{
          position: "fixed",
          top: "80px",
          right: "30px",
          background: "#4BB543",
          color: "#fff",
          padding: "1rem 2rem",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          zIndex: 1000,
          fontWeight: "bold"
        }}>
          Added to cart!
        </div>
      )}
      {items.length === 0 ? (
        <p>No menu items found for this restaurant.</p>
      ) : (
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {items.map(item => (
            <div key={item.id} style={{
              border: "1px solid #eee",
              borderRadius: "10px",
              padding: "1rem",
              width: "200px",
              background: "#fff"
            }}>
              <img src={item.img} alt={item.name} style={{ width: "100%", borderRadius: "8px", height: "100px", objectFit: "cover" }} />
              <h4>{item.name}</h4>
              <p>{item.category}</p>
              <p>₹{item.price}</p>
              <button
  className="add-to-cart-btn"
  onClick={() => handleAddToCart(item)}
>
  🛒 Add to Cart
</button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;