import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaHome, FaUtensils, FaShoppingCart, FaSignInAlt, FaUserPlus, FaClipboardList, FaUserCircle } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [userName, setUserName] = useState(localStorage.getItem('thindi_user_name') || '');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dropdownOpen]);

  useEffect(() => {
    // Listen for changes to localStorage (e.g., login/logout in other tabs)
    const onStorage = () => {
      setUserName(localStorage.getItem('thindi_user_name') || '');
    };
    window.addEventListener('storage', onStorage);
    // Listen for custom event for single-tab login
    const onUserLogin = () => setUserName(localStorage.getItem('thindi_user_name') || '');
    window.addEventListener('thindi_user_login', onUserLogin);
    // Set on mount
    setUserName(localStorage.getItem('thindi_user_name') || '');
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('thindi_user_login', onUserLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('thindi_user_name');
    localStorage.removeItem('thindi_user_email');
    setUserName('');
    window.location.href = '/login';
  };


  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="../images/thindi bell.jpg" alt="Thindi Bell Logo" />
        <span>Thindi Bell</span>
      </div>

      <div className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          <FaHome /> Home
        </Link>
        <Link to="/restaurants" className={location.pathname === '/restaurants' ? 'active' : ''}>
          <FaUtensils /> Restaurants
        </Link>
        <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}>
          <FaShoppingCart /> Cart
        </Link>
        <Link to="/orders" className={location.pathname === '/orders' ? 'active' : ''}>
          <FaClipboardList /> Orders
        </Link>
        {!userName ? (
          <>
            <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>
              <FaSignInAlt /> Login
            </Link>
            <Link to="/signup" className={location.pathname === '/signup' ? 'active' : ''}>
              <FaUserPlus /> Signup
            </Link>
          </>
        ) : (
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '10px' }} ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((open) => !open)}
              style={{
                display: 'flex', alignItems: 'center', gap: '7px',
                background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontWeight: 700, fontSize: '1.05rem', textTransform: 'capitalize', padding: 0
              }}
            >
              <FaUserCircle style={{ color: '#fff', fontSize: '1.5rem' }} />
              {userName}
              <span style={{ fontSize: '1.1rem', marginLeft: 2 }}>{dropdownOpen ? '▲' : '▼'}</span>
            </button>
            {dropdownOpen && (
              <div style={{
                position: 'absolute',
                top: '110%',
                right: 0,
                background: '#fff',
                color: '#333',
                borderRadius: '8px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.13)',
                minWidth: '170px',
                zIndex: 1000,
                padding: '0.5rem 0',
                fontWeight: 500
              }}>
                <div style={{ padding: '10px 18px', cursor: 'pointer', borderBottom: '1px solid #eee' }}
                  onClick={() => { setDropdownOpen(false); navigate('/my-account'); }}>
                  My Account
                </div>
                <div style={{ padding: '10px 18px', cursor: 'pointer', borderBottom: '1px solid #eee' }}
                  onClick={() => { setDropdownOpen(false); navigate('/edit-profile'); }}>
                  Edit Profile
                </div>
                <div style={{ padding: '10px 18px', cursor: 'pointer', color: '#ff4d4f' }} onClick={() => { setDropdownOpen(false); handleLogout(); }}>
                  Logout
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
export default Navbar;
