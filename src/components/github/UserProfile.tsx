import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { iUserProfile } from '../../shared/interfaces';
import { UserRepos } from './user-repos/UserRepos';
import './UserProfile.scss';

export const UserProfile: React.FC = () => {
  const { repo } = useParams<{ repo: string }>();

  const [userProfile, setUserProfile] = useState<iUserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const API_URL = process.env.API_URL;

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get<iUserProfile>(`${API_URL}/api/github/profile/${repo}`, {
          withCredentials: true,
        });

        setUserProfile(response.data);
      } catch (error) {
        setError('Unable to retrieve user profile.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (repo) {
      fetchUserProfile();
    }
  }, [repo]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!userProfile) {
    return <div>No user profile found.</div>;
  }

  console.log('userProfile: ', userProfile);

  return (
    <div className="user-profile-container">
      <h2>User Profile</h2>
      <div className="user-profile">
        <p>
          <strong>Name:</strong>
          <a href={`https://www.github.com/${userProfile.login}`} target="_blank">
            {userProfile.login}
          </a>
        </p>
        <p>
          <strong>Bio:</strong> {userProfile.bio}
        </p>
        <p>
          <strong>Location:</strong> {userProfile.location}
        </p>
        <p>
          <strong>Company:</strong> {userProfile.company}
        </p>
        <p>
          <strong>Public Repos:</strong> {userProfile.public_repos}
        </p>
        <p>
          <strong>Followers:</strong> {userProfile.followers}
        </p>
        <p>
          <strong>Following:</strong> {userProfile.following}
        </p>
      </div>
      <h1>Repos:</h1>
      <div>
        <UserRepos />
      </div>
    </div>
  );
};
