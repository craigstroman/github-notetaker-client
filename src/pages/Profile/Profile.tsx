import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Logout } from '../../components/Logout/Logout';
import { SearchGitHub } from '../../components/search-github/SearchGitHub';
import './Profile.scss';

interface iUserProfile {
  id: number;
  name: string;
  email: string;
  provider: string;
  oauth_id: string;
  profile_picture: string;
  createdAt: string;
  updatedAt: string;
}

export const Profile: React.FC = () => {
  const [user, setUser] = useState<iUserProfile | null>(null);
  const [notes, setNotes] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const API_URL = process.env.API_URL;

  useEffect(() => {
    const getUserProfile = async () => {
      try {
        const response = await axios.get<iUserProfile>(`${API_URL}/api/profile`, {
          withCredentials: true,
        });

        setUser(response.data);
      } catch (error) {
        setError('Unable to retrieve user profile.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    const getUserNotes = async () => {
      try {
        const response = await axios.get<any[]>(`${API_URL}/api/notes`, {
          withCredentials: true,
        });

        console.log('notes: ', response.data);

        setNotes(response.data);
      } catch (error) {
        setError('Unable to retrieve user notes.');
        console.error(error);
      }
    };

    getUserProfile();
    getUserNotes();
  }, [API_URL]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="profile-container">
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
        {notes.length >= 1 &&
          notes.map((note) => (
            <div key={note.id} className="note">
              <p>{note.content}</p>
            </div>
          ))}
        {notes.length === 0 && <p>No notes found.</p>}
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
