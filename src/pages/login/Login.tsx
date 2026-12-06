import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGooglePlusSquare,
  faFacebookSquare,
  faGithubSquare,
  faApple,
} from '@fortawesome/free-brands-svg-icons';
import './Login.scss';

export const Login: React.FC = () => {
  const API_URL = process.env.API_URL || 'http://localhost:42222'; // Fallback to localhost if not set

  return (
    <div className="login-container">
      <div className="social-login-container">
        <a className="social-login-button google-button" href={`${API_URL}/auth/google`}>
          <FontAwesomeIcon icon={faGooglePlusSquare} className="google-plus-square" />
          Google
        </a>
      </div>
      <div className="social-login-container">
        <a className="social-login-button facebook-button" href={`${API_URL}/auth/facebook`}>
          <FontAwesomeIcon icon={faFacebookSquare} className="facebook-square" />
          Facebook
        </a>
      </div>
      <div className="social-login-container">
        <a className="social-login-button github-button" href={`${API_URL}/auth/github`}>
          <FontAwesomeIcon icon={faGithubSquare} className="github-square" />
          GitHub
        </a>
      </div>
    </div>
  );
};
