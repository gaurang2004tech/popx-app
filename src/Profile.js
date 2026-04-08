import React from 'react';

function Profile() {
  return (
    <div className="screen profile-screen">
      <div className="profile-header">
        <h2>Account Settings</h2>
      </div>
      
      <div className="profile-content">
        <div className="user-info">
          <div className="avatar-container">
            <img src="https://i.pravatar.cc/150?img=47" alt="Profile" className="avatar" />
            <div className="camera-icon">📷</div>
          </div>
          <div className="user-details">
            <h3>Marry Doe</h3>
            <p>Marry@Gmail.Com</p>
          </div>
        </div>
        
        <p className="bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
        
        <hr className="dashed-line" />
      </div>
    </div>
  );
}

export default Profile;