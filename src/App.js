// src/App.js
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './services/firebase';
import { onAuthChange } from './services/authService';

// Pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import LostFoundPage from './pages/LostFoundPage';
import ComplaintsPage from './pages/ComplaintsPage';
import VolunteerPage from './pages/VolunteerPage';

// Components
import Header from './components/common/Header';
import Footer from './components/common/Footer';

import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS import (agar index.js mein nahi hai to yahan daal do)

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthChange((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div 
          className="spinner-border text-primary" 
          style={{ color: '#66b032' }} 
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Header is shown on all pages */}
        <Header />

        <main className="flex-grow-1">
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected routes - redirect to login if not authenticated */}
            <Route
              path="/dashboard"
              element={user ? <DashboardPage /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/lost-found"
              element={user ? <LostFoundPage /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/complaints"
              element={user ? <ComplaintsPage /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/volunteer"
              element={user ? <VolunteerPage /> : <Navigate to="/login" replace />}
            />

            {/* Default route - redirect based on auth status */}
            <Route
              path="*"
              element={user ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />}
            />
          </Routes>
        </main>

        {/* Footer is shown on all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;





// src/App.js
/*import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './services/firebase';
import { onAuthChange } from './services/authService';

// Pages
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import LostFoundPage from './pages/LostFoundPage';
import ComplaintsPage from './pages/ComplaintsPage';
import VolunteerPage from './pages/VolunteerPage';

// Components
import Header from './components/common/Header';
import Footer from './components/common/Footer';

import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthChange((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" style={{ color: '#66b032' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Header is shown on all pages */}
        <Header />

        <main className="flex-grow-1">
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected routes - redirect to login if not authenticated */}
            <Route
              path="/dashboard"
              element={user ? <DashboardPage /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/lost-found"
              element={user ? <LostFoundPage /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/complaints"
              element={user ? <ComplaintsPage /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/volunteer"
              element={user ? <VolunteerPage /> : <Navigate to="/login" replace />}
            />

            {/* Default route - redirect based on auth status */}
            <Route
              path="*"
              element={user ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />}
            />
          </Routes>
        </main>

        {/* Footer is shown on all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;*/