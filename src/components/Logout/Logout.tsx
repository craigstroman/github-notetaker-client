import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export const Logout: React.FC = () => {
  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const API_URL = process.env.API_URL || 'http://localhost:42222'; // Fallback to localhost if not set

  const handleLogout = async (): Promise<void> => {
    setLoading(true);
    setErrorMessage('');

    localStorage.clear();

    try {
      await axios.post(
        `${API_URL}/logout`,
        {},
        {
          withCredentials: true,
        },
      );

      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      setErrorMessage('Unable to log out. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button type="button" onClick={handleLogout} disabled={loading}>
        {loading ? 'Logging out...' : 'Logout'}
      </button>

      {errorMessage && <p role="alert">{errorMessage}</p>}
    </>
  );
};
