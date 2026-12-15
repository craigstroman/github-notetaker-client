import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { iNotes } from '../../../shared/interfaces';
import './NotesList.scss';

export const NotesList: React.FC = () => {
  const [notesList, setNotesList] = useState<iNotes[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const API_URL = process.env.API_URL;

  useEffect(() => {
    const getUserNotes = async () => {
      try {
        const response = await axios.get<iNotes[]>(`${API_URL}/api/notes`, {
          withCredentials: true,
        });

        setNotesList(response.data);
      } catch (error) {
        setError('Unable to retrieve user notes.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getUserNotes();
  }, [API_URL]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="notes-content">
      <ul className="notes-list">
        {notesList &&
          notesList.map((note) => (
            <li key={note.id} className="note-item">
              {note.text}
            </li>
          ))}
      </ul>
    </div>
  );
};
