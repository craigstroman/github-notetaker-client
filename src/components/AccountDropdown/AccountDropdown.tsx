import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGear, faUser, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import { Logout } from '../Logout/Logout';
import axios from 'axios';
import './AccountDropdown.scss';

export const AccountDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleAccount = () => {
    setIsOpen(false);
    navigate('/account');
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:4222/logout', {}, { withCredentials: true });

      setIsOpen(false);
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Unable to log out:', error);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="account-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="account-dropdown-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Account settings"
        aria-expanded={isOpen}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setIsOpen(false);
        }}
      >
        <FontAwesomeIcon icon={faGear} />
      </button>

      {isOpen && (
        <ul className="account-dropdown-menu">
          <li>
            <button type="button" onClick={handleAccount}>
              <FontAwesomeIcon icon={faUser} />
              Account
            </button>
          </li>

          <li>
            <button type="button" onClick={handleLogout}>
              <FontAwesomeIcon icon={faRightFromBracket} />
              <Logout />
            </button>
          </li>
        </ul>
      )}
    </div>
  );
};
