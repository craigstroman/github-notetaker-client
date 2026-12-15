import React from 'react';
import { Header } from '../../components/Header/Header';
import './Home.scss';

export const Home: React.FC = () => (
  <div className="container">
    <div className="header-container">
      <h1>
        <a href="/">GitHub Note Taker</a>
      </h1>
    </div>
    <div className="content">
      <a href="/login">Login</a>
    </div>
  </div>
);
