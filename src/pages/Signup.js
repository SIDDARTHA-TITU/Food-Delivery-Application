import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
  const [role, setRole] = useState('user');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    } else if (name.length < 3) {
      newErrors.name = 'Name should be at least 3 characters';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else if (!/[0-9]/.test(password) || !/[!@#$%^&*]/.test(password)) {
      newErrors.password = 'Include a number and a special character';
    }

    if (role === 'admin' && !secretKey.trim()) {
      newErrors.secretKey = 'Admin secret key is required';
    }

    if (role === 'delivery' && !vehicle.trim()) {
      newErrors.vehicle = 'Vehicle type is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Store user name in localStorage for prefill and for Navbar display after login
    localStorage.setItem('thindi_user_name_signup', name);
    localStorage.setItem('thindi_user_name', name);

    console.log({ role, name, email, password, secretKey, vehicle });
    navigate('/login');
  };

  return (
    <div className="signup-bg" style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #ff6a00, #ee0979)",
      padding: "1rem",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>{`
        .signup-card {
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 4px 30px rgba(255, 100, 100, 0.25);
          max-width: 400px;
          width: 100%;
          padding: 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          animation: slideUp 0.6s ease-out;
        }

        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(50px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .signup-logo {
          width: 100px;
          height: 100px;
          object-fit: contain;
          margin-bottom: 1.2rem;
        }

        .signup-title {
          font-size: 1.8rem;
          font-weight: 700;
          color: #ff4d4f;
          margin-bottom: 0.5rem;
          text-align: center;
        }

        .signup-desc {
          font-size: 1rem;
          color: #777;
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .signup-form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .signup-input,
        .signup-select {
          padding: 0.85rem 1rem;
          border-radius: 8px;
          border: 1px solid #ddd;
          font-size: 1rem;
          background: #fefefe;
          transition: all 0.2s;
        }

        .signup-input:focus,
        .signup-select:focus {
          border-color: #ff4d4f;
          outline: none;
          background: #fff;
        }

        .signup-select {
          cursor: pointer;
          color: #555;
        }

        .signup-btn {
          padding: 0.9rem;
          background: linear-gradient(to right, #ff4d4f, #ff9050);
          color: #fff;
          border: none;
          font-weight: 600;
          border-radius: 8px;
          font-size: 1.1rem;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .signup-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(255, 77, 77, 0.3);
        }

        .signup-link {
          margin-top: 1.2rem;
          font-size: 0.95rem;
          text-align: center;
        }

        .signup-link a {
          color: #ff4d4f;
          font-weight: 600;
          text-decoration: none;
          margin-left: 4px;
        }

        .signup-link a:hover {
          text-decoration: underline;
        }

        .signup-bg-3d {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
        }

        .food-float {
          position: absolute;
          opacity: 0.15;
          animation: float 6s infinite ease-in-out alternate;
        }

        .food1 { top: 10%; left: 5%; width: 70px; animation-delay: 0s; }
        .food2 { top: 20%; right: 6%; width: 60px; animation-delay: 2s; }
        .food3 { bottom: 15%; left: 10%; width: 55px; animation-delay: 1s; }
        .food4 { bottom: 10%; right: 8%; width: 75px; animation-delay: 3s; }

        @keyframes float {
          0% { transform: translateY(0); }
          100% { transform: translateY(-25px) rotate(5deg); }
        }

        @media (max-width: 500px) {
          .signup-card {
            padding: 1.5rem;
            max-width: 95vw;
          }
          .signup-title {
            font-size: 1.5rem;
          }
          .signup-desc {
            font-size: 0.95rem;
          }
        }
      `}</style>

      <div className="signup-card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3595/3595455.png"
          alt="Logo"
          className="signup-logo"
        />
        <div className="signup-title">Join Thindi Bell</div>
        <div className="signup-desc">Delivering happiness to your doorstep!</div>

        <form onSubmit={handleSubmit} className="signup-form" noValidate>
          <select
            className="signup-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">Signup as User</option>
            <option value="admin">Signup as Admin</option>
            <option value="delivery">Signup as Delivery Partner</option>
          </select>

          <input
            type="text"
            className="signup-input"
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            onBlur={validate}
          />
          {errors.name && <span style={{ color: '#ee0979' }}>{errors.name}</span>}

          <input
            type="email"
            className="signup-input"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onBlur={validate}
          />
          {errors.email && <span style={{ color: '#ee0979' }}>{errors.email}</span>}

          <input
            type="password"
            className="signup-input"
            placeholder="Create Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onBlur={validate}
          />
          {errors.password && <span style={{ color: '#ee0979' }}>{errors.password}</span>}

          {role === 'admin' && (
            <>
              <input
                type="text"
                className="signup-input"
                placeholder="Admin Secret Key"
                value={secretKey}
                onChange={e => setSecretKey(e.target.value)}
                onBlur={validate}
              />
              {errors.secretKey && <span style={{ color: '#ee0979' }}>{errors.secretKey}</span>}
            </>
          )}

          {role === 'delivery' && (
            <>
              <input
                type="text"
                className="signup-input"
                placeholder="Vehicle Type (e.g. Bike)"
                value={vehicle}
                onChange={e => setVehicle(e.target.value)}
                onBlur={validate}
              />
              {errors.vehicle && <span style={{ color: '#ee0979' }}>{errors.vehicle}</span>}
            </>
          )}

          <button type="submit" className="signup-btn">Create Account</button>
        </form>

        <div className="signup-link">
          Already have an account?
          <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;