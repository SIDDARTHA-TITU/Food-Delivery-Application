import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './Cart';

function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState({ name: '', street: '', city: '', zip: '' });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [processing, setProcessing] = useState(false);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });
  const [showQRModal, setShowQRModal] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleInput = (e) => setAddress({ ...address, [e.target.name]: e.target.value });
  const handleCardInput = (e) => setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });

  const useCurrentLocation = async () => {
    if (!navigator.geolocation) return alert("Geolocation not supported.");
    setLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}`
          );
          const data = await res.json();
          setAddress((prev) => ({
            ...prev,
            street: data.address.road || '',
            city: data.address.city || data.address.town || data.address.village || '',
            zip: data.address.postcode || '',
          }));
        } catch {
          alert("Failed to fetch address.");
        } finally {
          setLoadingLocation(false);
        }
      },
      () => {
        alert("Location access denied.");
        setLoadingLocation(false);
      }
    );
  };

  const isFormValid = () => {
    if (Object.values(address).some(v => !v) || !paymentMethod) return false;
    if (paymentMethod === 'stripe_test') {
      return cardDetails.number && cardDetails.expiry && cardDetails.cvv;
    }
    return true;
  };

  const processOrder = () => {
    const order = {
      id: Date.now(),
      items: cart,
      address,
      paymentMethod,
      total,
      date: new Date().toLocaleString()
    };

    localStorage.setItem('latestOrder', JSON.stringify(order));
    const orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
    orderHistory.push(order);
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    clearCart();
    navigate('/bill');
  };

  const handlePlaceOrder = async () => {
    if (!isFormValid()) return;
    if (paymentMethod === 'phonepe') {
      setShowQRModal(true);
    } else {
      setProcessing(true);
      await new Promise(res => setTimeout(res, 1500)); // simulate delay
      processOrder();
    }
  };

  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div style={containerStyle}>
      <h2 style={{ color: "#ff4d4f", marginBottom: "1.5rem" }}>Checkout Summary</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty. <br /><a href="/" style={{ color: "#ff4d4f", textDecoration: "underline" }}>Go back to Home</a></p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map(item => (
              <li key={item.id} style={itemStyle}>
                <strong>{item.name}</strong> — Qty: {item.qty} × ₹{item.price} = <strong>₹{item.qty * item.price}</strong>
              </li>
            ))}
          </ul>
          <h3 style={{ textAlign: "right", marginTop: "1.5rem" }}>Total: <span style={{ color: "#ff4d4f" }}>₹{total}</span></h3>

          <div style={{ marginTop: "2rem" }}>
            <h3>Delivery Address</h3>
            <button
              onClick={useCurrentLocation}
              disabled={loadingLocation}
              style={locationBtn}
            >
              {loadingLocation ? "Fetching Location..." : "Use Current Location"}
            </button>

            {['name', 'street', 'city', 'zip'].map(field => (
              <div key={field} style={{ marginBottom: '1rem' }}>
                <label>{field === 'zip' ? 'ZIP Code' : field.charAt(0).toUpperCase() + field.slice(1)}</label>
                <input
                  type="text"
                  name={field}
                  value={address[field]}
                  onChange={handleInput}
                  style={inputStyle}
                />
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2rem" }}>
            <h3>Payment Method</h3>
            <select
              value={paymentMethod}
              onChange={e => setPaymentMethod(e.target.value)}
              style={inputStyle}
            >
              <option value="">Select payment</option>
              <option value="phonepe">PhonePe</option>
              <option value="stripe_test">Stripe</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>

          {paymentMethod === 'stripe_test' && (
            <div style={{ marginTop: "1rem" }}>
              <input type="text" name="number" placeholder="Card Number" value={cardDetails.number} onChange={handleCardInput} style={inputStyle} />
              <input type="text" name="expiry" placeholder="Expiry" value={cardDetails.expiry} onChange={handleCardInput} style={inputStyle} />
              <input type="text" name="cvv" placeholder="CVV" value={cardDetails.cvv} onChange={handleCardInput} style={inputStyle} />
            </div>
          )}

          <button
            onClick={handlePlaceOrder}
            disabled={processing || !isFormValid()}
            style={placeOrderBtn}
          >
            {processing ? "Processing..." : "Place Order"}
          </button>
        </>
      )}

      {/* PhonePe QR Modal */}
      {showQRModal && (
        <div style={modalBackdrop}>
          <div style={modalOverlayBlur} />
          <div style={modalContent}>
            <h2 style={{ color: "#4a148c", marginBottom: "1rem" }}>Pay with PhonePe</h2>
            <p style={{ color: "#555", marginBottom: "1.5rem" }}>Scan this QR to complete payment</p>

            <div style={qrWrapper}>
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=your-merchant-id@upi&pn=NiceFood"
                alt="PhonePe QR"
                style={{ width: 200, height: 200 }}
              />
            </div>

            <button
              onClick={() => {
                setShowQRModal(false);
                processOrder();
              }}
              style={doneButton}
            >
              ✅ Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const containerStyle = {
  maxWidth: "700px",
  margin: "2rem auto",
  background: "#fff",
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.07)"
};

const itemStyle = {
  marginBottom: "1rem",
  padding: "1rem",
  border: "1px solid #eee",
  borderRadius: "8px",
  background: "#fafafa"
};

const inputStyle = {
  width: '100%',
  padding: '.6rem',
  border: '1px solid #ccc',
  borderRadius: '6px',
  marginBottom: '0.5rem'
};

const locationBtn = {
  marginBottom: '1rem',
  padding: '0.6rem 1rem',
  backgroundColor: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer'
};

const placeOrderBtn = {
  marginTop: "2rem",
  width: "100%",
  padding: "1rem",
  backgroundColor: "#28a745",
  color: "#fff",
  fontWeight: "bold",
  border: "none",
  borderRadius: "8px"
};

const modalBackdrop = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0,0,0,0.6)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 9999,
};

const modalOverlayBlur = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backdropFilter: 'blur(5px)',
  zIndex: -1
};

const modalContent = {
  backgroundColor: '#fff',
  padding: '2rem 2.5rem',
  borderRadius: '20px',
  textAlign: 'center',
  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  zIndex: 10000,
  position: 'relative',
  width: '300px'
};

const qrWrapper = {
  padding: '1rem',
  borderRadius: '16px',
  border: '4px solid #4a148c',
  display: 'inline-block',
  marginBottom: '1.5rem',
  animation: 'glow 2s infinite alternate'
};

const doneButton = {
  marginTop: '1rem',
  padding: '0.8rem 1.5rem',
  backgroundColor: '#4a148c',
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold'
};

export default Checkout;
