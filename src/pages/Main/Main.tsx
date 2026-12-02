import React from 'react';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import Home from '../Home/Home';
import Profile from '../Profile/Profile';
import { Login } from '../login/Login';
import { SearchGitHub } from '../../components/search-github/SearchGitHub';
import './Main.scss';

const Main: React.FC = () => {
  return (
    <div className="content">
      <BrowserRouter>
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile/:repo" element={<Profile />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default Main;
