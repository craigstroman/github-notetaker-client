import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Logout } from '../../components/Logout/Logout';
import { SearchGitHub } from '../../components/search-github/SearchGitHub';
import { ReposWithNotes } from '../../components/notes/ReposWithNotes/ReposWithNotes';
import { iProfile } from '../../shared/interfaces';
import { Header } from '../../components/Header/Header';
import './Profile.scss';

export const Profile: React.FC = () => {
  const [user, setUser] = useState<iProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const API_URL = process.env.API_URL;

  useEffect(() => {
    const getUserProfile = async () => {
      try {
        const response = await axios.get<iProfile>(`${API_URL}/api/profile`, {
          withCredentials: true,
        });

        localStorage.setItem('user', JSON.stringify(response.data));

        setUser(response.data);
      } catch (error) {
        setError('Unable to retrieve user profile.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getUserProfile();
  }, [API_URL]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="profile-container">
      <Header />
      <div className="profile-content">
        <h2>User Profile</h2>
        <div className="profile-content">You are now logged in!</div>
        {user && (
          <div className="user-details">
            <p>
              <strong>ID:</strong> {user.id}
            </p>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a>
            </p>
            <p>
              <strong>Provider:</strong> {user.provider}
            </p>
            <p>
              <strong>OAuth ID:</strong> {user.oauth_id}
            </p>
            <p>
              <strong>Profile Picture:</strong>
            </p>
            <img src={user.profile_picture} alt="Profile" />
            <p>
              <strong>Created At:</strong> {new Date(user.createdAt).toLocaleString()}
            </p>
            <p>
              <strong>Updated At:</strong> {new Date(user.updatedAt).toLocaleString()}
            </p>
          </div>
        )}
      </div>
      <div className="profile-content">
        <h1>Repos with Notes</h1>
        <ReposWithNotes />
      </div>
      <div className="profile-content">
        <SearchGitHub />
      </div>
      <div className="profile-content">
        <Logout />
      </div>
    </div>
  );
};
