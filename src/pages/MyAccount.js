import React from 'react';

function MyAccount() {
  const userName = localStorage.getItem('thindi_user_name') || '';
  const email = localStorage.getItem('thindi_user_email') || '';
  const phone = localStorage.getItem('thindi_user_phone') || '';
  const address = localStorage.getItem('thindi_user_address') || '';
  const city = localStorage.getItem('thindi_user_city') || '';
  const state = localStorage.getItem('thindi_user_state') || '';
  const country = localStorage.getItem('thindi_user_country') || '';
  const pincode = localStorage.getItem('thindi_user_pincode') || '';
  const role = localStorage.getItem('thindi_user_role') || 'user';
  const photo = localStorage.getItem('thindi_user_photo') || '';
  return (
    <div style={{ maxWidth: 500, margin: '40px auto', background: '#fff', borderRadius: 12, boxShadow: '0 4px 24px #0001', padding: '2.5rem 2rem', textAlign: 'center' }}>
      <h2 style={{ color: '#ff4d4f', marginBottom: 18 }}>My Account</h2>
      <div style={{ marginBottom: 18 }}>
        {photo ? (
          <img src={photo} alt="Profile" style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', border: '2px solid #ffb347' }} />
        ) : (
          <div style={{ width: 90, height: 90, borderRadius: '50%', background: '#eee', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, color: '#bbb', border: '2px solid #ffb347' }}>
            <span role="img" aria-label="User">👤</span>
          </div>
        )}
      </div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>Username:</strong> {userName}</div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>Email:</strong> {email}</div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>Phone:</strong> {phone}</div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>Address:</strong> {address}</div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>City:</strong> {city}</div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>State:</strong> {state}</div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>Country:</strong> {country}</div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>Pincode:</strong> {pincode}</div>
      <div style={{ fontSize: '1.1rem', marginBottom: 10 }}><strong>Role:</strong> {role.charAt(0).toUpperCase() + role.slice(1)}</div>
    </div>
  );
}

export default MyAccount;
