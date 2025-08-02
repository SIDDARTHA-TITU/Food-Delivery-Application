import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { CartProvider } from './pages/Cart';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';
import Placeorder from './pages/Placeorder';
import Bill from './pages/Bill';
import Navbar from './components/Navbar';
import MyAccount from './pages/MyAccount';
import EditProfile from './pages/EditProfile';
import { Navigate, Outlet } from 'react-router-dom';
// Protect routes: if not logged in, redirect to login
function RequireAuth() {
  const isLoggedIn = !!localStorage.getItem('thindi_user_name');
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

const VoiceAssistant = () => {
  const recognitionRef = useRef(null);
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const [lastCommand, setLastCommand] = useState('');
  const [backendResponse, setBackendResponse] = useState('');

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase();
      setLastCommand(command);
      console.log("Command:", command);
      handleCommand(command);
      fetchBackend(command); // Send command to backend
    };

    recognition.onend = () => {
      if (listening) recognition.start();
    };

    recognitionRef.current = recognition;
  }, [listening]);

  // 👉 Voice command navigation logic
  const handleCommand = (cmd) => {
    if (cmd.includes('home')) navigate('/');
    else if (cmd.includes('menu')) navigate('/restaurants');
    else if (cmd.includes('cart')) navigate('/cart');
    else if (cmd.includes('order') || cmd.includes('place order')) navigate('/placeorder');
    else if (cmd.includes('login')) navigate('/login');
    else if (cmd.includes('signup')) navigate('/signup');
    else if (cmd.includes('bill')) navigate('/bill');
    else if (cmd.includes('history')) navigate('/orders');
    else if (cmd.includes('check out')) navigate('/checkout');
    else if (cmd.includes('pizza')) navigate('/menu/1'); // Example
    else alert(`Command "${cmd}" not recognized`);
  };

  // 👉 Backend call using fetch()
  const fetchBackend = async (cmd) => {
    try {
      const res = await fetch('http://localhost:8070/api/command', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ command: cmd })
      });

      const data = await res.text(); // or use .json() if JSON returned
      setBackendResponse(data);
      console.log("Backend Response:", data);
    } catch (error) {
      console.error("Failed to reach backend:", error);
      setBackendResponse("Failed to contact server.");
    }
  };

  // 🎙️ Mic Toggle
  const toggleMic = () => {
    if (!recognitionRef.current) return;

    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: 20,
      right: 20,
      zIndex: 999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end'
    }}>
      <button
        onClick={toggleMic}
        style={{
          backgroundColor: listening ? '#ff4d4f' : '#888',
          color: '#fff',
          padding: '10px 16px',
          fontSize: '1rem',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}
      >
        {listening ? '🎙️ Listening (click to stop)' : '🎤 Start Voice Assistant'}
      </button>
      {lastCommand && (
        <div style={{
          marginTop: '8px',
          background: '#fff',
          padding: '8px 14px',
          borderRadius: '6px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          fontSize: '0.9rem'
        }}>
          <strong>Heard:</strong> {lastCommand}<br />
          <strong>Backend:</strong> {backendResponse}
        </div>
      )}
    </div>
  );
};

// 📱 Main App
function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <div style={{ height: "70px" }}></div>
        <VoiceAssistant />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<RequireAuth />}> {/* All routes below require login */}
            <Route path="/" element={<Home />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/menu/:id" element={<Menu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<OrderHistory />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/placeorder" element={<Placeorder />} />
            <Route path="/bill" element={<Bill />} />
            <Route path="/my-account" element={<MyAccount />} />
            <Route path="/edit-profile" element={<EditProfile />} />
          </Route>
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
