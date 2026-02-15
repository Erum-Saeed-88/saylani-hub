// src/pages/VolunteerPage.jsx
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import VolunteerForm from '../components/Volunteer/VolunteerForm';
import VolunteerList from '../components/Volunteer/VolunteerList';
import { toast } from 'react-toastify';

const VolunteerPage = () => {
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
            Volunteer Registration Module
          </h2>

          <div className="row">
            <div className="col-lg-5 mb-4">
              <VolunteerForm />
            </div>

            <div className="col-lg-7">
              <VolunteerList />
            </div>
          </div>

          <div className="alert alert-light mt-4" role="alert">
            <strong>Note:</strong> All registered volunteers are visible here (admin view simulation). In production, restrict VolunteerList to admins only.
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VolunteerPage;