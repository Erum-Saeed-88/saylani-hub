// src/pages/SignupPage.jsx
import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Signup from '../components/Auth/Signup';

const SignupPage = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      
      <main className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <Signup />
      </main>
      
      <Footer />
    </div>
  );
};

export default SignupPage;