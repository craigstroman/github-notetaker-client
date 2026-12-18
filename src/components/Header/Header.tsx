import React from 'react';
import { AccountDropdown } from '../AccountDropdown/AccountDropdown';
import './Header.scss';

export const Header: React.FC = () => {
  return (
    <div className="header-container">
      <div className="title">
        <h1>
          <a href="/profile">GitHub Note Taker</a>
        </h1>
      </div>
      <div className="header-account">
        <AccountDropdown />
      </div>
    </div>
  );
};
