import React from 'react';
import './Header.scss';

export const Header: React.FC = () => {
  return (
    <div className="header-container">
      <h1>
        <a href="/profile">GitHub Note Taker</a>
      </h1>
    </div>
  );
};
