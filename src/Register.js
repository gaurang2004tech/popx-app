import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [isAgency, setIsAgency] = useState('yes');

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen form-screen">
      <h1>Create your<br/>PopX account</h1>

      <form onSubmit={handleRegister} className="auth-form">
        <div className="input-group">
          <label>Full Name<span>*</span></label>
          <input type="text" defaultValue="Marry Doe" required />
        </div>
        <div className="input-group">
          <label>Phone number<span>*</span></label>
          <input type="tel" defaultValue="Marry Doe" required />
        </div>
        <div className="input-group">
          <label>Email address<span>*</span></label>
          <input type="email" defaultValue="Marry Doe" required />
        </div>
        <div className="input-group">
          <label>Password <span>*</span></label>
          <input type="password" defaultValue="Marry Doe" required />
        </div>
        <div className="input-group">
          <label>Company name</label>
          <input type="text" defaultValue="Marry Doe" />
        </div>

        <div className="radio-group">
          <p>Are you an Agency?<span>*</span></p>
          <div className="radio-options">
            <label>
              <input 
                type="radio" 
                name="agency" 
                value="yes" 
                checked={isAgency === 'yes'} 
                onChange={(e) => setIsAgency(e.target.value)}
              /> Yes
            </label>
            <label>
              <input 
                type="radio" 
                name="agency" 
                value="no" 
                checked={isAgency === 'no'} 
                onChange={(e) => setIsAgency(e.target.value)}
              /> No
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary form-submit">Create Account</button>
      </form>
    </div>
  );
}

export default Register;