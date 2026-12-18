import React from 'react';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from '../../components/ProtectedRoute/ProtectedRoute';
import { Home } from '../Home/Home';
import { Profile } from '../Profile/Profile';
import { UserProfile } from '../UserProfile/UserProfile';
import { Login } from '../login/Login';
import { Account } from '../Account/Account';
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
            <Route element={<ProtectedRoute />}>
              <Route path="/account" element={<Account />} />
            </Route>
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default Main;
