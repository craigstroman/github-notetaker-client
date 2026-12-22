import React, { useState } from 'react';
import axios from 'axios';
import { iEditNoteProps, iNotes } from '../../../shared/interfaces';
import './EditNotes.scss';

export const EditNotes: React.FC<iEditNoteProps> = ({ note, onNoteUpdated, onCancel }) => {
  const [text, setText] = useState<string>(note.text);
  const [error, setError] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const API_URL = process.env.API_URL;

  const handleUpdateNote = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError('');
    setIsSaving(true);

    try {
      const response = await axios.patch<iNotes>(
        `${API_URL}/api/notes/editNote/${note.id}`,
        { text: text.trim() },
        { withCredentials: true },
      );

      onNoteUpdated(response.data);
    } catch (error) {
      console.error('Error updating note:', error);
      setError('Unable to update note. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form className="edit-notes-content" onSubmit={handleUpdateNote}>
      <input
        type="text"
        className={`edit-notes-input form-control ${error ? 'is-invalid' : ''}`}
        value={text}
        onChange={(event) => setText(event.target.value)}
        required
      />

      {error && <p className="error">{error}</p>}

      <div className="edit-note-actions">
        <button type="button" className="btn btn-danger" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="btn btn-primary" disabled={isSaving || !text.trim()}>
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};
