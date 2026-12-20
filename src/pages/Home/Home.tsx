import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.scss';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/login');
  };
  return (
    <div className="container">
      <div className="header-container">
        <h1>
          <a href="/">GitHub Note Taker</a>
        </h1>
      </div>
      <div className="content">
        <h1>Welcome to GitHub Note Taker</h1>
        <h2>Your repositories. Your notes. All in one place.</h2>
        <div className="content text">
          GitHub Note Taker is a simple and intuitive application designed to help developers stay organized
          by creating and managing personal notes associated with their GitHub repositories. Whether you're
          tracking development progress, documenting ideas, recording bugs, or keeping track of future
          improvements, GitHub Note Taker helps you keep important information in one convenient location.
        </div>
        <div className="content">
          <b>Key Features:</b>
          <div className="text-row">
            <span className="bold-text">Browse Your Repositories </span> - Easily access and view your GitHub
            repositories.
          </div>
          <div className="text-row">
            <span className="bold-text">Create Notes</span> - Save important information associated with
            individual repositories.
          </div>
          <div className="text-row">
            <span className="bold-text">Stay Organized</span> - Keep track of development tasks, ideas, and
            project details.
          </div>
          <div className="text-row">
            <span className="bold-text">Improve Productivity</span> - Spend less time searching for
            information and more time writing code.
          </div>
        </div>
        <div className="content get-started">
          <b>Get Started</b>
          <br />
          Sign in to your account to start exploring your GitHub repositories and creating notes today.
          <button type="button" className="btn btn-primary" onClick={handleNavigate}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};
