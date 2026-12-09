import React from 'react';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from '../../components/ProtectedRoute/ProtectedRoute';
import { Home } from '../Home/Home';
import { Profile } from '../Profile/Profile';
import { UserProfile } from '../../components/github/UserProfile';
import { Login } from '../login/Login';
import './Main.scss';

const Main: React.FC = () => {
  return (
    <div className="content">
      <BrowserRouter>
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<Profile />} />
            </Route>
            <Route element={<ProtectedRoute />}>
              <Route path="/profile/:repo" element={<UserProfile />} />
            </Route>
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default Main;
