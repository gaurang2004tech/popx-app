import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen form-screen">
      <h1>Signin to your<br/>PopX account</h1>
      <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

      <form onSubmit={handleLogin} className="auth-form">
        <div className="input-group">
          <label>Email Address</label>
          <input type="email" placeholder="Enter email address" required />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="Enter password" required />
        </div>
        
        <button type="submit" className="btn-disabled">Login</button>
      </form>
    </div>
  );
}

export default Login;