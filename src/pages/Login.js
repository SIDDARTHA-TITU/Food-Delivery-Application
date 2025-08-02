import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) {
      newErrors.username = 'Username is required';
    } else if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;

    // Always set username for Navbar display
    localStorage.setItem('thindi_user_name', username);
    window.dispatchEvent(new Event('thindi_user_login'));

    console.log(`Logging in as ${role}`);
    if (role === 'admin') navigate('/admin');
    else if (role === 'delivery') navigate('/partner-dashboard');
    else navigate('/');
  };

  return (
    <div className="login-bg" style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(120deg, #ff4d4f 0%, #ffb347 100%)",
      padding: "1rem",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>
        {`
          .login-bg-3d {
            position: absolute;
            inset: 0;
            z-index: 0;
            overflow: hidden;
            pointer-events: none;
          }
          .food-float {
            position: absolute;
            opacity: 0.18;
            filter: drop-shadow(0 4px 16px #ff4d4f33);
            animation: float3d 7s infinite linear alternate, rotate3d 9s infinite linear alternate;
          }
          .food1 { left: 8%; top: 12%; width: 70px; animation-delay: 0s, 0s; }
          .food2 { right: 10%; top: 20%; width: 60px; animation-delay: 2s, 1s; }
          .food3 { left: 15%; bottom: 10%; width: 55px; animation-delay: 1s, 2s; }
          .food4 { right: 12%; bottom: 15%; width: 80px; animation-delay: 3s, 0.5s; }

          @keyframes float3d {
            0% { transform: translateY(0px) scale(1);}
            100% { transform: translateY(-40px) scale(1.1);}
          }
          @keyframes rotate3d {
            0% { transform: rotateZ(0deg);}
            100% { transform: rotateZ(18deg);}
          }

          .login-card {
            background: #fff;
            border-radius: 18px;
            box-shadow: 0 4px 32px 0 #ff4d4f22;
            max-width: 370px;
            width: 100%;
            padding: 2.2rem 2rem 1.5rem 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            animation: fadeInUp 0.8s cubic-bezier(.68,-0.55,.27,1.55);
            z-index: 2;
            position: relative;
          }
          .login-logo {
            width: 150px;
            height: 100px;
            margin-bottom: 1.2rem;
            object-fit: contain;
          }
          .login-title {
            color: #ff4d4f;
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
            letter-spacing: 1px;
            text-align: center;
          }
          .login-desc {
            color: #888;
            font-size: 1.05rem;
            margin-bottom: 1.7rem;
            text-align: center;
          }
          .login-form {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          .login-input, .login-select {
            padding: 0.85rem 1rem;
            border-radius: 7px;
            border: 1px solid #eee;
            font-size: 1rem;
            background: #fafafa;
            transition: border 0.2s;
          }
          .login-input:focus, .login-select:focus {
            border: 1.5px solid #ff4d4f;
            outline: none;
            background: #fff;
          }
          .login-btn {
            background: linear-gradient(90deg, #ff4d4f 60%, #ffb347 100%);
            color: #fff;
            border: none;
            padding: 0.85rem;
            border-radius: 7px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            margin-top: 0.3rem;
            box-shadow: 0 2px 10px #ff4d4f22;
            transition: background 0.2s, transform 0.2s;
          }
          .login-btn:hover {
            background: #ff4d4f;
            transform: translateY(-2px) scale(1.03);
          }
          .login-link {
            margin-top: 1.2rem;
            text-align: center;
            font-size: 1rem;
          }
          .login-link a {
            color: #ff4d4f;
            font-weight: 600;
            text-decoration: none;
            margin-left: 0.2rem;
          }
          .login-link a:hover {
            text-decoration: underline;
          }
          @media (max-width: 500px) {
            .login-card {
              padding: 1.3rem 0.7rem 1.1rem 0.7rem;
              max-width: 98vw;
            }
            .login-title {
              font-size: 1.4rem;
            }
            .food-float { width: 40px !important; }
          }
          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(40px);}
            100% { opacity: 1; transform: translateY(0);}
          }
        `}
      </style>

      <div className="login-card">
        <img
          src="../images/thindi bell.jpg"
          alt="Thindi Bell Logo"
          className="login-logo"
        />
        <div className="login-title">Login</div>
        <div className="login-desc">
          Order your favourite food from top restaurants. Fast, fresh, and easy!
        </div>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="login-select"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="delivery">Delivery Partner</option>
          </select>

          <input
            type="text"
            className="login-input"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            onBlur={validate}
          />
          {errors.username && <span style={{ color: '#ff4d4f', fontSize: '0.9rem' }}>{errors.username}</span>}

          <input
            type="password"
            className="login-input"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onBlur={validate}
          />
          {errors.password && <span style={{ color: '#ff4d4f', fontSize: '0.9rem' }}>{errors.password}</span>}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="login-link">
          New to ThindiBell?
          <Link to="/signup">Register here</Link>
        </div>
        {/* Google Login Button at the bottom */}
        <button
          type="button"
          className="google-login-btn"
          onClick={() => alert('Google login not yet implemented')}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            background: '#fff',
            color: '#444',
            border: '1px solid #eee',
            borderRadius: '7px',
            fontWeight: 600,
            fontSize: '1.05rem',
            padding: '0.7rem 0',
            marginTop: '1.1rem',
            cursor: 'pointer',
            boxShadow: '0 2px 8px #0001',
            transition: 'background 0.2s, color 0.2s',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 48 48" style={{marginRight: 6}}><g><path fill="#4285F4" d="M44.5 20H24v8.5h11.7C34.7 33.9 29.8 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 6 .9 8.3 2.7l6.2-6.2C34.2 4.5 29.4 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.5 20-21 0-1.3-.1-2.7-.3-4z"/><path fill="#34A853" d="M6.3 14.7l7 5.1C15.5 16.1 19.4 13 24 13c3.1 0 6 .9 8.3 2.7l6.2-6.2C34.2 4.5 29.4 3 24 3c-7.2 0-13 5.8-13 13 0 2.1.5 4.1 1.3 5.7z"/><path fill="#FBBC05" d="M24 44c5.8 0 10.7-3.1 13.7-7.7l-6.3-5c-2.1 1.4-4.7 2.2-7.4 2.2-5.7 0-10.5-3.9-12.2-9.1l-7 5.4C7.9 39.1 15.3 44 24 44z"/><path fill="#EA4335" d="M44.5 20H24v8.5h11.7c-1.1 3.1-4.2 6.5-11.7 6.5-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 6 .9 8.3 2.7l6.2-6.2C34.2 4.5 29.4 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.5 20-21 0-1.3-.1-2.7-.3-4z"/></g></svg>
          Continue with Google
        </button>
      </div>
    </div>
  );
}

export default Login;