// src/pages/ComplaintsPage.jsx
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import ComplaintForm from '../components/Complaints/ComplaintForm';
import ComplaintList from '../components/Complaints/ComplaintList';
import { toast } from 'react-toastify';

const ComplaintsPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        toast.info('Please login to access this page');
        navigate('/login');
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1 py-5">
        <div className="container">
          <h2 className="mb-4 text-center" style={{ color: '#0057a8' }}>
            Complaints & Maintenance
          </h2>

          <div className="row">
            <div className="col-lg-5 mb-4">
              <ComplaintForm />
            </div>

            <div className="col-lg-7">
              <ComplaintList />
            </div>
          </div>

          <div className="alert alert-light mt-4" role="alert">
            <strong>Status tracking:</strong> Submitted → In Progress → Resolved
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ComplaintsPage;