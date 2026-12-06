import React, { useEffect, useState } from 'react';
import { Logout } from '../../components/Logout/Logout';
import './Profile.scss';

export const Profile: React.FC = () => {
  return (
    <div className="profile-container">
      <div className="profile-content">You are now logged in!</div>
      <div className="profile-content">
        <Logout />
      </div>
    </div>
  );
};
