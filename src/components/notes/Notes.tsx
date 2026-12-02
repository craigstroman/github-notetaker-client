import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { AddNote } from './add/AddNote';
import { NotesList } from './notes-list/NotesList';
import './Notes.scss';

export const Notes: React.FC = () => {
  const { repo } = useParams<{ repo: string }>();

  const handleGetNotes = async (repo: string) => {};

  useEffect(() => {
    if (repo) {
      handleGetNotes(repo);
    }
  }, [repo]);

  return (
    <div className="notes-container">
      <header className="header">{<h4>Notes for {/*profileState.value.name*/}</h4>}</header>
    </div>
  );
};
