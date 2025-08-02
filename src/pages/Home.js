import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './Cart'; 

const featuredRestaurants = [
  {
    id: 1,
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1593504049359-74330189a345?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGl6emF8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 2,
    name: "Sushi World",
    cuisine: "Japanese",
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VzaGl8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 3,
    name: "Burger Town",
    cuisine: "American",
    rating: 4.3,
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "Spice of South",
    cuisine: "South Indian",
    rating: 4.3,
    img: "https://images.unsplash.com/photo-1665660710687-b44c50751054?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNvdXRoJTIwaW5kaWFuJTIwZm9vZHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 5,
    name: "Biryani Dhamaka",
    cuisine: "Indian",
    rating: 4.3,
    img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmlyeWFuaXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 6,
    name: "Brew & Bloom",
    cuisine: "cafe",
    rating: 4.3,
    img: "https://images.unsplash.com/photo-1547298046-aad144f1bd7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QnJldyUyMCUyNiUyMEJsb29tfGVufDB8fDB8fHww"
  },

  {
    id: 7,
    name: " Perk & Pastry",
    cuisine: "cafe",
    rating: 4.8,
    img: "https://images.unsplash.com/photo-1581845446212-892ef36faec7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8UGVyayUyMCUyNiUyMFBhc3RyeXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 8,
    name: "Mexican Machos",
    cuisine: "mexican",
    rating: 4.8,
    img: "https://images.unsplash.com/photo-1595259601701-ccc4aa91c073?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1leGljYW4lMjBtYWNob3MlMjBjYWZlfGVufDB8fDB8fHww"
  },

  

];

const popularDishes = [
  {
    id: 1,
    name: "Margherita Pizza",
    restaurantId: 1,
    price: 500,
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "California Roll",
    restaurantId: 2,
    price: 80,
    img: "https://plus.unsplash.com/premium_photo-1691091725166-e6329e49662b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2FsaWZvcm5pYSUyMHJvbGx8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 3,
    name: "Classic Burger",
    restaurantId: 3,
    price: 100,
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80"
  },
  


];

function Home() {
  const { addToCart } = useCart();
  return (
    <div style={{ padding: "1rem", maxWidth: "1200px", margin: "0 auto" }}>
      <style>
        {`
          @media (max-width: 700px) {
            .flex-wrap {
              flex-direction: column !important;
              gap: 1rem !important;
            }
            .card, .dish-card {
              width: 100% !important;
              min-width: 0 !important;
            }
            .home-title {
              font-size: 1.7rem !important;
            }
          }
          /* Animations */
          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(40px);}
            100% { opacity: 1; transform: translateY(0);}
          }
          @keyframes popIn {
            0% { opacity: 0; transform: scale(0.7);}
            80% { opacity: 1; transform: scale(1.08);}
            100% { opacity: 1; transform: scale(1);}
          }
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 #ff4d4f44;}
            70% { box-shadow: 0 0 0 10px #ff4d4f00;}
            100% { box-shadow: 0 0 0 0 #ff4d4f44;}
          }
          .home-title {
            animation: popIn 1s cubic-bezier(.68,-0.55,.27,1.55);
          }
          .card {
            animation: fadeInUp 0.8s cubic-bezier(.68,-0.55,.27,1.55);
            transition: transform 0.2s, box-shadow 0.2s;
          }
          .card:hover {
            transform: translateY(-6px) scale(1.03);
            box-shadow: 0 6px 24px #ff4d4f22;
          }
          .dish-card {
            animation: fadeInUp 1.2s cubic-bezier(.68,-0.55,.27,1.55);
            transition: transform 0.2s, box-shadow 0.2s;
          }
          .dish-card:hover {
            transform: translateY(-4px) scale(1.03);
            box-shadow: 0 4px 16px #ffb34733;
          }
          .bell-anim {
            animation: pulse 1.5s infinite;
          }
        `}
      </style>
      
      <h1 className="home-title" style={{ color: "#ff4d4f", display: "flex", alignItems: "center", gap: "0.7rem", fontSize: "2.2rem" }}>
        Thindi Bell!!
        <img
          src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
          alt="Bell Icon"
          className="bell-anim"
          style={{ width: "40px", height: "40px", verticalAlign: "middle" }}
        />
      </h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
        Discover the best food & drinks in your city. Order from top restaurants and get it delivered fast!
      </p>

      <h2 style={{ marginTop: "2rem", color: "#ff4d4f" }}>Featured Restaurants</h2>
      <div className="flex-wrap" style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        {featuredRestaurants.map((r, i) => (
          <div key={r.id} className="card" style={{
            border: "4px solid #eee",
            borderRadius: "15px",
            padding: "1rem",
            width: "220px",
            minWidth: "220px",
            background: "#fafafa",
            boxSizing: "border-box",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            animationDelay: `${i * 0.12 + 0.2}s`
          }}>
            <img src={r.img} alt={r.name} style={{ width: "100%", borderRadius: "8px", height: "120px", objectFit: "cover" }} />
            <h3 style={{ fontSize: "1.15rem" }}>{r.name}</h3>
            <p style={{ margin: "0.2rem 0" }}>{r.cuisine}</p>
            <p style={{ margin: "0.2rem 0" }}>⭐ {r.rating}</p>
            <Link to={`/menu/${r.id}`}>
              <button style={{
                width: "100%",
                background: "#ff4d4f",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "0.6rem",
                fontWeight: 600,
                cursor: "pointer",
                marginTop: "0.5rem",
                transition: "background 0.2s, color 0.2s"
              }}>View Menu</button>
            </Link>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "2.5rem", color: "#ff4d4f" }}>Popular Dishes</h2>
      <div className="flex-wrap" style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        {popularDishes.map((dish, i) => (
          <div key={dish.id} className="dish-card" style={{
            border: "1px solid #eee",
            borderRadius: "10px",
            padding: "1rem",
            width: "200px",
            minWidth: "200px",
            background: "#fff",
            boxSizing: "border-box",
            boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            animationDelay: `${i * 0.13 + 0.4}s`
          }}>
            <img src={dish.img} alt={dish.name} style={{ width: "100%", borderRadius: "8px", height: "100px", objectFit: "cover" }} />
            <h4 style={{ fontSize: "1.05rem" }}>{dish.name}</h4>
            <p style={{ margin: "0.2rem 0" }}>₹{dish.price}</p>
            <Link to={`/menu/${dish.restaurantId}`}>
            <button/>
            <button
  onClick={() => addToCart(dish)}
  style={{
    width: "100%",
    background: "linear-gradient(135deg, #ff7e5f, #feb47b)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "0.75rem 1rem",
    fontWeight: 700,
    fontSize: "1rem",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
    transition: "all 0.3s ease",
    textTransform: "uppercase",
    letterSpacing: "1px"
  }}
  onMouseOver={e => {
    e.target.style.background = "linear-gradient(135deg, #feb47b, #ff7e5f)";
    e.target.style.boxShadow = "0 6px 15px rgba(0, 0, 0, 0.3)";
  }}
  onMouseOut={e => {
    e.target.style.background = "linear-gradient(135deg, #ff7e5f, #feb47b)";
    e.target.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.2)";
  }}
>
  Add to Cart
</button>

             
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;