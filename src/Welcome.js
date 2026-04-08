import React from 'react';
import { useNavigate } from 'react-router-dom';

function Welcome() {
  const navigate = useNavigate();

  // Coordinates for the yellow coins based on the image
  const coins = [
    { id: 12, top: '5%', left: '8%' },
    { id: 8, top: '8%', right: '15%' },
    { id: 6, top: '15%', left: '25%' },
    { id: 7, top: '18%', left: '35%' },
    { id: 1, top: '23%', left: '38%' },
    { id: 2, top: '28%', left: '40%' },
    { id: 3, top: '33%', left: '48%' },
    { id: 4, top: '37%', left: '56%' },
    { id: 5, top: '41%', left: '65%' },
    { id: 14, top: '48%', left: '42%' },
    { id: 13, top: '51%', left: '25%' },
    { id: 11, bottom: '29%', right: '35%', zIndex: 10 }, 
    { id: 10, bottom: '15%', left: '25%', zIndex: 10 }, 
    { id: 9, bottom: '15%', left: '45%', zIndex: 10 }
  ];

  return (
    <div className="screen welcome-screen">
      
      {/* Rendering the coins */}
      {coins.map((coin, index) => (
        <div 
          key={index} 
          className="coin" 
          style={{ 
            top: coin.top, 
            left: coin.left, 
            right: coin.right, 
            bottom: coin.bottom,
            zIndex: coin.zIndex || 1 
          }}
        >
          {coin.id}
        </div>
      ))}

      {/* Wrapping the bottom content to ensure it sits properly with the coins */}
      <div className="content-bottom" style={{ zIndex: 2, position: 'relative', width: '100%' }}>
        <h1>Welcome to PopX</h1>
        <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        
        <button 
          className="btn-primary" 
          onClick={() => navigate('/register')}
        >
          Create Account
        </button>
        <button 
          className="btn-secondary" 
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;