import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './AddNote.scss';

export const AddNote: React.FC = () => {
  const { repo } = useParams<{ repo: string }>();
  const [note, setNote] = useState<string>('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formInput = document.getElementsByClassName('form-note-input')[0] as HTMLInputElement;

    if (repo) {
      // await dispatch(addNotesAsync({ repo, note }));
      setNote('');
      formInput.value = '';
    }
  };

  return <div className="notes-container">Add Notes</div>;
};
