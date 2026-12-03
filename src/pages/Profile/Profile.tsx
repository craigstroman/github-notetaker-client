import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LoadingScreen } from '../../common/LoadingScreen/LoadingScreen';
import { UserProfile } from '../../components/github/UserProfile';
import { UserRepos } from '../../components/github/user-repos/UserRepos';
import { Notes } from '../../components/notes/Notes';
import { Login } from '../login/Login';
import './Profile.scss';

const Profile: React.FC = () => {
  return <div>You are now logged in!</div>;
};

export default Profile;
