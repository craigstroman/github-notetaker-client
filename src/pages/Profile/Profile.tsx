import React, { useEffect, useState } from 'react';
import './Profile.scss';

export const Profile: React.FC = () => {
  return (
    <div className="profile-container">
      <div className="profile-content">You are now logged in!</div>
      <div className="profile-content">
        <a href="/logout" className="logout-button">
          Logout
        </a>
      </div>
    </div>
  );
};
