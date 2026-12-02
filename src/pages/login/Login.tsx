import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGooglePlusSquare,
  faFacebookSquare,
  faGithubSquare,
  faApple,
} from '@fortawesome/free-brands-svg-icons';
import './Login.scss';

export const Login: React.FC = () => (
  <div className="login-container">
    <div className="social-login-container">
      <a className="social-login-button google-button" href="http://localhost:42222/auth/google">
        <FontAwesomeIcon icon={faGooglePlusSquare} className="google-plus-square" />
        Google
      </a>
    </div>
    <div className="social-login-container">
      <a className="social-login-button facebook-button" href="http://localhost:42222/auth/facebook">
        <FontAwesomeIcon icon={faFacebookSquare} className="facebook-square" />
        Facebook
      </a>
    </div>
    <div className="social-login-container">
      <a className="social-login-button github-button" href="http://localhost:42222/auth/github">
        <FontAwesomeIcon icon={faGithubSquare} className="github-square" />
        GitHub
      </a>
    </div>
    <div className="social-login-container">
      <a className="social-login-button apple-button" href="http://localhost:42222/auth/github">
        <FontAwesomeIcon icon={faApple} className="facebook-square" />
        Apple
      </a>
    </div>
  </div>
);
