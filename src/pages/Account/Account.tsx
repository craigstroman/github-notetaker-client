import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { iAccount } from '../../shared/interfaces';
import { Header } from '../../components/Header/Header';
import './Account.scss';

const API_URL = process.env.API_URL;

export const Account: React.FC = () => {
  const navigate = useNavigate();
  const [account, setAccount] = useState<iAccount>({
    first_name: '',
    last_name: '',
    email: '',
    profile_picture: '',
  });

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const getAccount = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/account`, {
          withCredentials: true,
        });

        setAccount({
          first_name: response.data[0].first_name ?? '',
          last_name: response.data[0].last_name ?? '',
          email: response.data[0].email ?? '',
          profile_picture: response.data[0].profile_picture ?? '',
        });
      } catch (error) {
        setError('Unable to retrieve account information.');
      } finally {
        setLoading(false);
      }
    };

    getAccount();
  }, []);

  const handleUpdateAccount = async (values: iAccount) => {
    setSuccess('');
    setError('');

    try {
      const response = await axios.patch(`${API_URL}/api/account/update`, values, {
        withCredentials: true,
      });

      setAccount(response.data);
      setSuccess('Account information updated successfully.');
    } catch (error) {
      console.log('error: ', error);
      setError('Unable to update account information.');
    }
  };

  const handleDeleteAccount = async () => {
    setSuccess('');
    setError('');

    try {
      const response = await axios.get(`${API_URL}/api/account/delete`, {
        withCredentials: true,
      });

      setAccount(response.data);
      setSuccess('Account deleted successfully.');

      localStorage.clear();

      navigate('/login', { replace: true });
    } catch (error) {
      console.log('error: ', error);
      setError('Unable to delete account.');
    }
  };

  return (
    <div className="account-container">
      <Header />

      <div className="account-container">
        <h1>My Account</h1>

        <p>Manage your personal account information.</p>

        {success && <div className="success-message">{success}</div>}

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <p>Loading account information...</p>
        ) : (
          <Formik<iAccount>
            initialValues={account}
            enableReinitialize
            validate={(values) => {
              const errors: Partial<iAccount> = {};

              if (!values.first_name.trim()) {
                errors.first_name = 'First name is required.';
              }

              if (!values.last_name.trim()) {
                errors.last_name = 'Last name is required.';
              }

              return errors;
            }}
            onSubmit={handleUpdateAccount}
          >
            {({ isSubmitting, dirty, isValid }) => (
              <Form className="account-form">
                <h2>Personal Information</h2>

                <div className="form-group">
                  <label htmlFor="firstName">First Name:</label>

                  <Field
                    type="text"
                    id="first_name"
                    name="first_name"
                    autoComplete="given-name"
                    disabled={isSubmitting}
                    className="form-control"
                  />

                  <ErrorMessage name="firstName" component="div" className="field-error" />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name:</label>

                  <Field
                    type="text"
                    id="last_name"
                    name="last_name"
                    autoComplete="family-name"
                    disabled={isSubmitting}
                    className="form-control"
                  />

                  <ErrorMessage name="lastName" component="div" className="field-error" />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Email:</label>

                  <Field
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    disabled={isSubmitting}
                    className="form-control"
                  />

                  <ErrorMessage name="email" component="div" className="field-error" />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Profile Picture:</label>

                  <Field
                    type="text"
                    id="profile_picture"
                    name="profile_picture"
                    autoComplete="profile_picture"
                    disabled={isSubmitting}
                    className="form-control"
                  />

                  <ErrorMessage name="profile_picture" component="div" className="field-error" />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting || !dirty || !isValid}
                >
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </Form>
            )}
          </Formik>
        )}
        <div className="delete-account">
          <span className="danger-zone-text">Danger Zone</span>
          <br />
          Delete account Permanently delete your account and all associated notes. You can restore your
          account if you delete it.
          <div className="delete-account-button">
            <button type="button" className="btn danger-button" onClick={handleDeleteAccount}>
              Delete account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
