import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { iProfile, iAddNotesProps } from '../../../shared/interfaces';
import './AddNotes.scss';

export const AddNotes: React.FC<iAddNotesProps> = ({ onNoteAdded }) => {
  const { repo } = useParams<{ repo: string }>();
  const [user, setUser] = useState<iProfile | null>(null);
  const [note, setNote] = useState<string>('');
  const [error, setError] = useState<string>('');
  const API_URL = process.env.API_URL;

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formInput = document.getElementsByClassName('add-notes-input')[0] as HTMLInputElement;
    setError('');

    const userData = JSON.parse(localStorage.getItem('user') || '');

    setUser(userData);

    if (!formInput.value.trim()) {
      setError('Please complete all fields.');
      return;
    }

    setNote(formInput.value);

    try {
      const response = await axios.post(
        `${API_URL}/api/notes/saveNote`,
        {
          repo,
          creatorId: user ? user.id : 0,
          note,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true,
        },
      );

      if (response) {
        onNoteAdded(response.data);
        setNote('');
        formInput.value = '';
      }
    } catch (error) {
      console.log('There was an error saving the note.');
      console.log('error: ', error);
      setError('Unable to save note.');
    }
  };

  return (
    <React.Fragment>
      <div className="add-notes-content">
        <h3>Add Notes</h3>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit} className="input-container">
          <input
            type="text"
            className={`add-notes-input form-control ${error ? 'is-invalid' : ''}`}
            placeholder="Add a new note"
            aria-label="Add note input"
            onChange={(e) => setNote(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Save Note
          </button>
        </form>
      </div>
    </React.Fragment>
  );
};
