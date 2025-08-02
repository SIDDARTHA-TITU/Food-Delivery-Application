import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const restaurants = [
  { id: 1, name: "Pizza Palace", rating: 4.5, cuisine: "Italian", location: "Downtown", img: "https://images.unsplash.com/photo-1593504049359-74330189a345?w=600&auto=format&fit=crop&q=60" },
  { id: 2, name: "Sushi World", rating: 4.7, cuisine: "Japanese", location: "Uptown", img: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&auto=format&fit=crop&q=60" },
  { id: 3, name: "Burger Town", rating: 4.3, cuisine: "American", location: "City Center", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "Spice of South", rating: 4.6, cuisine: "South Indian", location: "MG Road", img: "https://images.unsplash.com/photo-1665660710687-b44c50751054?w=600&auto=format&fit=crop&q=60" },
  { id: 5, name: "Biryani Dhamaka", rating: 4.4, cuisine: "Indian", location: "Old Town", img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=60" },
  { id: 6, name: "Taco Fiesta", rating: 4.2, cuisine: "Mexican", location: "Market Street", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80" },
  { id: 7, name: "Dragon Express", rating: 4.5, cuisine: "Chinese", location: "Chinatown", img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80" },
  { id: 8, name: "Le Paris Café", rating: 4.8, cuisine: "French", location: "Boulevard", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80" }
];

function Restaurants() {
  const [selectedCuisine, setSelectedCuisine] = useState("All");

  const cuisines = ["All", ...Array.from(new Set(restaurants.map(r => r.cuisine)))];
  const filteredRestaurants = selectedCuisine === "All"
    ? restaurants
    : restaurants.filter(r => r.cuisine === selectedCuisine);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1rem" }}>
      <style>
        {`
          .restaurants-title {
            color: #ff4d4f;
            font-size: 2.2rem;
            font-weight: 700;
            margin-bottom: 1rem;
            text-align: center;
            animation: popIn 1s cubic-bezier(.68,-0.55,.27,1.55);
          }
          .cuisine-dropdown {
            margin: 1rem auto 2rem;
            text-align: center;
          }
          .cuisine-dropdown select {
            padding: 0.5rem 1rem;
            border-radius: 8px;
            border: 1px solid #ddd;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
          }
          .restaurants-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 2rem;
          }
          .restaurant-card {
            background: #fff;
            border-radius: 18px;
            box-shadow: 0 4px 24px 0 #ff4d4f11;
            padding: 1.2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            transition: transform 0.2s, box-shadow 0.2s;
            animation: fadeInUp 0.8s cubic-bezier(.68,-0.55,.27,1.55);
          }
          .restaurant-card:hover {
            transform: translateY(-8px) scale(1.03);
            box-shadow: 0 8px 32px #ff4d4f22;
          }
          .restaurant-img {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            object-fit: cover;
            margin-bottom: 1rem;
            box-shadow: 0 2px 12px #ffb34733;
            border: 4px solid #fff;
          }
          .restaurant-name {
            font-size: 1.25rem;
            font-weight: 600;
            color: #222;
            margin-bottom: 0.3rem;
            text-align: center;
          }
          .restaurant-cuisine {
            color: #ff4d4f;
            font-size: 1.05rem;
            font-weight: 500;
            margin-bottom: 0.2rem;
          }
          .restaurant-location {
            color: #888;
            font-size: 0.98rem;
            margin-bottom: 0.4rem;
          }
          .restaurant-rating {
            background: linear-gradient(90deg, #ffb347 60%, #ff4d4f 100%);
            color: #fff;
            font-weight: 600;
            border-radius: 6px;
            padding: 0.3rem 0.8rem;
            font-size: 1rem;
            margin-bottom: 0.7rem;
          }
          .restaurant-menu-btn {
            width: 100%;
            background: #ff4d4f;
            color: #fff;
            border: none;
            border-radius: 7px;
            padding: 0.7rem;
            font-weight: 600;
            font-size: 1.08rem;
            cursor: pointer;
            margin-top: 0.5rem;
            transition: background 0.2s, transform 0.2s;
            box-shadow: 0 2px 10px #ff4d4f22;
          }
          .restaurant-menu-btn:hover {
            background: #ffb347;
            transform: scale(1.04);
          }
          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(40px);}
            100% { opacity: 1; transform: translateY(0);}
          }
          @keyframes popIn {
            0% { opacity: 0; transform: scale(0.7);}
            80% { opacity: 1; transform: scale(1.08);}
            100% { opacity: 1; transform: scale(1);}
          }
          @media (max-width: 700px) {
            .restaurants-title { font-size: 1.4rem; }
            .restaurant-img { width: 80px; height: 80px; }
            .restaurant-card { padding: 1rem; }
          }
        `}
      </style>

      <div className="restaurants-title">Explore Restaurants by Cuisine</div>

      <div className="cuisine-dropdown">
        <select value={selectedCuisine} onChange={(e) => setSelectedCuisine(e.target.value)}>
          {cuisines.map(cuisine => (
            <option key={cuisine} value={cuisine}>{cuisine}</option>
          ))}
        </select>
      </div>

      <div className="restaurants-grid">
        {filteredRestaurants.map(r => (
          <div key={r.id} className="restaurant-card">
            <img src={r.img} alt={r.name} className="restaurant-img" />
            <div className="restaurant-name">{r.name}</div>
            <div className="restaurant-cuisine">{r.cuisine}</div>
            <div className="restaurant-location">{r.location}</div>
            <div className="restaurant-rating">⭐ {r.rating}</div>
            <Link to={`/menu/${r.id}`}>
              <button className="restaurant-menu-btn">View Menu</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Restaurants;
