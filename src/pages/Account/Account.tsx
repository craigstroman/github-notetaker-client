import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { iAccount } from '../../shared/interfaces';
import { Header } from '../../components/Header/Header';
import './Account.scss';

// TODO: Continue work on the account page and allow a user to change their first name, last name, and email address locally only to the app and don't update their OAuth information
// TODO: Separate the first name and last name into separate columns in the user table.

const API_URL = process.env.API_URL;

export const Account: React.FC = () => {
  const [account, setAccount] = useState<iAccount>({
    firstName: '',
    lastName: '',
  });

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const getAccount = async () => {
      try {
        const response = await axios.get(`${API_URL}/account`, {
          withCredentials: true,
        });

        setAccount({
          firstName: response.data.firstName ?? '',
          lastName: response.data.lastName ?? '',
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
      const response = await axios.patch(`${API_URL}/account`, values, {
        withCredentials: true,
      });

      setAccount(response.data);
      setSuccess('Account information updated successfully.');
    } catch (error) {
      setError('Unable to update account information.');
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

              if (!values.firstName.trim()) {
                errors.firstName = 'First name is required.';
              }

              if (!values.lastName.trim()) {
                errors.lastName = 'Last name is required.';
              }

              return errors;
            }}
            onSubmit={handleUpdateAccount}
          >
            {({ isSubmitting, dirty, isValid }) => (
              <Form className="account-form">
                <h2>Personal Information</h2>

                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>

                  <Field
                    type="text"
                    id="firstName"
                    name="firstName"
                    autoComplete="given-name"
                    disabled={isSubmitting}
                    className="form-control"
                  />

                  <ErrorMessage name="firstName" component="div" className="field-error" />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>

                  <Field
                    type="text"
                    id="lastName"
                    name="lastName"
                    autoComplete="family-name"
                    disabled={isSubmitting}
                    className="form-control"
                  />

                  <ErrorMessage name="lastName" component="div" className="field-error" />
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
      </div>
    </div>
  );
};
