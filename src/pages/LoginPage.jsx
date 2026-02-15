// src/pages/LoginPage.jsx
import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Login from '../components/Auth/Login';

const LoginPage = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      
      <main className="flex-grow-1 d-flex align-items-center justify-content-center py-5">
        <Login />
      </main>
      
      <Footer />
    </div>
  );
};

export default LoginPage;