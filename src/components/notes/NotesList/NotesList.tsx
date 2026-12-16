import React from 'react';
import { iNotesListProps } from '../../../shared/interfaces';
import './NotesList.scss';

export const NotesList: React.FC<iNotesListProps> = ({ notesList }) => {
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
