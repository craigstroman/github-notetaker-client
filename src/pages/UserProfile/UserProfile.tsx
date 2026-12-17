import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { iUserProfile, iNotes } from '../../shared/interfaces';
import { UserRepos } from '../../components/github/user-repos/UserRepos';
import { AddNotes } from '../../components/notes/AddNotes/AddNotes';
import { NotesList } from '../../components/notes/NotesList/NotesList';
import { Header } from '../../components/Header/Header';
import './UserProfile.scss';

export const UserProfile: React.FC = () => {
  const { repo } = useParams<{ repo: string }>();
  const [notesList, setNotesList] = useState<iNotes[]>();
  const [userProfile, setUserProfile] = useState<iUserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const API_URL = process.env.API_URL;

  useEffect(() => {
    const controller = new AbortController();

    const fetchUserData = async () => {
      setLoading(true);
      setError('');

      try {
        const [profileResponse, notesResponse] = await Promise.all([
          axios.get<iUserProfile>(`${API_URL}/api/github/profile/${repo}`, {
            withCredentials: true,
            signal: controller.signal,
          }),

          axios.get<iNotes[]>(`${API_URL}/api/notes`, {
            withCredentials: true,
            signal: controller.signal,
          }),
        ]);

        if (!controller.signal.aborted) {
          setUserProfile(profileResponse.data);
          setNotesList(notesResponse.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError('Unable to retrieve user data.');
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchUserData();
  }, [repo, API_URL]);

  const handleNoteAdded = (newNote: iNotes) => {
    setNotesList((prevNotes) => [...(prevNotes ?? []), newNote]);
  };

  const handleNoteDeleted = (noteId: number) => {
    setNotesList((prev) => (prev ?? []).filter((note) => note.id !== noteId));
  };

  const handleNoteUpdated = (updatedNote: iNotes) => {
    setNotesList((prev) => (prev ?? []).map((note) => (note.id === updatedNote.id ? updatedNote : note)));
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!userProfile) {
    return <div>No user profile found.</div>;
  }

  return (
    <div className="container">
      <Header />
      <div className="user-profile-container">
        <h2>User Profile</h2>
        <div className="user-profile">
          <p>
            <strong>Name:</strong>
            <a href={`https://www.github.com/${userProfile.login}`} target="_blank">
              {userProfile.login}
            </a>
          </p>
          <p>
            <strong>Bio:</strong> {userProfile.bio}
          </p>
          <p>
            <strong>Location:</strong> {userProfile.location}
          </p>
          <p>
            <strong>Company:</strong> {userProfile.company}
          </p>
          <p>
            <strong>Public Repos:</strong> {userProfile.public_repos}
          </p>
          <p>
            <strong>Followers:</strong>
            {userProfile.followers >= 1 ? (
              <span>
                <a href={`https://github.com/orgs/${userProfile.name}/followers`} target="_blank">
                  {userProfile.followers}
                </a>
              </span>
            ) : (
              <span>User does not have any followers.</span>
            )}
          </p>
          <p>
            <strong>Following:</strong>
            {userProfile.following >= 1 ? (
              <span>
                &nbsp;
                <a href={`https://github.com/${userProfile.name}?tab=following`} target="_blank">
                  {userProfile.following}
                </a>
              </span>
            ) : (
              <span>&nbsp;Not following any users.</span>
            )}
          </p>
        </div>
      </div>
      <div className="notes-container">
        <h1>Notes</h1>
        <div className="add-notes-container">
          <AddNotes onNoteAdded={handleNoteAdded} />
        </div>
        <div className="notes-container">
          {notesList && notesList.length >= 1 ? (
            <NotesList
              notesList={notesList}
              onNoteDeleted={handleNoteDeleted}
              onNoteUpdated={handleNoteUpdated}
            />
          ) : (
            <h3>Repo has no notes.</h3>
          )}
        </div>
      </div>
      <div className="repos-container">
        {userProfile.public_repos >= 1 ? (
          <React.Fragment>
            <h1>Repos:</h1>
            <div>
              <UserRepos />
            </div>
          </React.Fragment>
        ) : (
          <div>User has no repos.</div>
        )}
      </div>
    </div>
  );
};
