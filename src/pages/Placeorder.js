
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Placeorder() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      navigate("/orders"); // Auto-redirect to Order History after 5 seconds
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "2rem auto",
        padding: "2.5rem",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        textAlign: "center",
      }}
    >
      <h2 style={{ color: "#28a745", fontSize: "2rem", marginBottom: "1rem" }}>
        🎉 Order Placed!
      </h2>
      <p style={{ fontSize: "1.1rem", color: "#444", marginBottom: "1.2rem" }}>
        Thank you for your purchase. Your food is being prepared!
      </p>
      <p style={{ color: "#777" }}>
        You'll be redirected to your <strong>Order History</strong> shortly.
      </p>

      <button
        onClick={() => navigate("/orders")}
        style={{
          marginTop: "2rem",
          padding: "0.8rem 1.5rem",
          background: "#ff4d4f",
          border: "none",
          color: "#fff",
          borderRadius: "8px",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        View My Orders
      </button>
    </div>
  );
}

export default Placeorder;
