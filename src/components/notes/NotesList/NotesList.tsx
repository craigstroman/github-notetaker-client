import React, { useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faPencil } from '@fortawesome/free-solid-svg-icons';
import { iNotesListProps } from '../../../shared/interfaces';
import './NotesList.scss';

export const NotesList: React.FC<iNotesListProps> = ({ notesList, onNoteDeleted }) => {
  const API_URL = process.env.API_URL;

  const handelDeleteNote = async (noteId: number) => {
    try {
      await axios.delete(`${API_URL}/api/notes/deleteNote/${noteId}`, {
        withCredentials: true,
      });

      onNoteDeleted(noteId);
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  return (
    <div className="notes-content">
      <ul className="notes-list">
        {notesList &&
          notesList.map((note) => (
            <li key={note.id} className="note-item">
              <span className="note-text">{note.text}</span>
              <span className="edit-note-icon">
                <FontAwesomeIcon icon={faPencil} className="icon" aria-label="Edit icon" />
              </span>
              <span className="delete-note-icon">
                <FontAwesomeIcon
                  icon={faTrash}
                  className="icon"
                  aria-label="Delete icon"
                  onClick={() => handelDeleteNote(note.id)}
                />
              </span>
            </li>
          ))}
      </ul>
    </div>
  );
};
