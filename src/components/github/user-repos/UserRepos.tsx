import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ReactPaginate from 'react-paginate';
import '../../../common/CSS/pagination.scss';
import { iGitHubRepo } from '../../../shared/interfaces';
import './UserRepos.scss';

export const UserRepos: React.FC = () => {
  const { repo } = useParams<{ repo: string }>();
  const [reposList, setReposList] = useState<iGitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(0);

  const itemsPerPage: number = 15;

  const offset: number = currentPage * itemsPerPage;

  const currentItems: iGitHubRepo[] = reposList.slice(offset, offset + itemsPerPage);

  const pageCount: number = Math.ceil(reposList.length / itemsPerPage);

  const handlePageClick = (event: { selected: number }) => {
    setCurrentPage(event.selected);
  };

  const API_URL = process.env.API_URL;

  useEffect(() => {
    const fetchReposList = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/github/repos/${repo}`, {
          withCredentials: true,
          params: {
            per_page: 25,
            affiliation: 'owner',
          },
        });

        setReposList(data);
      } catch (error) {
        setError('Unable to retrieve user profile.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (repo) {
      fetchReposList();
    }
  }, [repo]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }
  return (
    <div className="repos-container">
      <h2>Your Repositories ({reposList ? reposList.length : 0})</h2>
      {reposList ? reposList.length === 0 && <p>No repositories found.</p> : ''}
      <ul className="repos-list">
        {currentItems.map((repo) => (
          <li key={repo.id} className="list-item">
            <h3>
              <a href={repo.html_url} target="_blank">
                {repo.name}
              </a>
            </h3>
            <p>{repo.description || 'No description'}</p>
            <span>{repo.language || 'Unknown'}</span>
            <span>{repo.private ? 'Private' : 'Public'}</span>
          </li>
        ))}
      </ul>
      {pageCount > 1 && (
        <ReactPaginate
          previousLabel="Previous"
          nextLabel="Next"
          breakLabel="..."
          pageCount={pageCount}
          marginPagesDisplayed={2}
          pageRangeDisplayed={3}
          onPageChange={handlePageClick}
          forcePage={currentPage}
          containerClassName="pagination"
          pageClassName="page-item"
          pageLinkClassName="page-link"
          activeClassName="active"
          previousClassName="previous"
          nextClassName="next"
          disabledClassName="disabled"
        />
      )}
    </div>
  );
};
