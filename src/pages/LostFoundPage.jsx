// src/pages/LostFoundPage.jsx
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import ItemForm from '../components/LostFound/ItemForm';
import ItemList from '../components/LostFound/ItemList';
import { toast } from 'react-toastify';

const LostFoundPage = () => {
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
            Lost & Found Module
          </h2>

          <div className="row">
            <div className="col-lg-5 mb-4">
              <ItemForm />
            </div>

            <div className="col-lg-7">
              <ItemList />
            </div>
          </div>

          <div className="alert alert-light mt-4" role="alert">
            <strong>Note:</strong> Status will change to "Found" when matching items are detected (admin or keyword matching can be added later).
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LostFoundPage;