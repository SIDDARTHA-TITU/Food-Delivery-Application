import React, { useState } from 'react';

function EditProfile() {
  const [username, setUsername] = useState(localStorage.getItem('thindi_user_name') || '');
  const [email, setEmail] = useState(localStorage.getItem('thindi_user_email') || '');
  const [phone, setPhone] = useState(localStorage.getItem('thindi_user_phone') || '');
  const [address, setAddress] = useState(localStorage.getItem('thindi_user_address') || '');
  const [city, setCity] = useState(localStorage.getItem('thindi_user_city') || '');
  const [stateVal, setStateVal] = useState(localStorage.getItem('thindi_user_state') || '');
  const [country, setCountry] = useState(localStorage.getItem('thindi_user_country') || '');
  const [pincode, setPincode] = useState(localStorage.getItem('thindi_user_pincode') || '');
  const [role, setRole] = useState(localStorage.getItem('thindi_user_role') || 'user');
  const [password, setPassword] = useState(localStorage.getItem('thindi_user_password') || '');
  const [photo, setPhoto] = useState(localStorage.getItem('thindi_user_photo') || '');

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('thindi_user_name', username);
    localStorage.setItem('thindi_user_email', email);
    localStorage.setItem('thindi_user_phone', phone);
    localStorage.setItem('thindi_user_address', address);
    localStorage.setItem('thindi_user_city', city);
    localStorage.setItem('thindi_user_state', stateVal);
    localStorage.setItem('thindi_user_country', country);
    localStorage.setItem('thindi_user_pincode', pincode);
    localStorage.setItem('thindi_user_role', role);
    localStorage.setItem('thindi_user_password', password);
    localStorage.setItem('thindi_user_photo', photo);
    window.dispatchEvent(new Event('thindi_user_login'));
    alert('Profile updated!');
  };

  return (
    <div>
      <h2>Edit Profile</h2>
      <form onSubmit={handleSave}>
        <div>
          {photo ? (
            <img src={photo} alt="Profile" width={90} height={90} />
          ) : (
            <span role="img" aria-label="User" style={{ fontSize: 38 }}>👤</span>
          )}
          <div>
            <input type="file" accept="image/*" onChange={handlePhotoChange} />
          </div>
        </div>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Phone:</label>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />
        </div>
        <div>
          <label>Address:</label>
          <input
            type="text"
            value={address}
            onChange={e => setAddress(e.target.value)}
          />
        </div>
        <div>
          <label>City:</label>
          <input
            type="text"
            value={city}
            onChange={e => setCity(e.target.value)}
          />
        </div>
        <div>
          <label>State:</label>
          <input
            type="text"
            value={stateVal}
            onChange={e => setStateVal(e.target.value)}
          />
        </div>
        <div>
          <label>Country:</label>
          <input
            type="text"
            value={country}
            onChange={e => setCountry(e.target.value)}
          />
        </div>
        <div>
          <label>Pincode:</label>
          <input
            type="text"
            value={pincode}
            onChange={e => setPincode(e.target.value)}
          />
        </div>
        <div>
          <label>Role:</label>
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="delivery">Delivery Partner</option>
          </select>
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditProfile;
