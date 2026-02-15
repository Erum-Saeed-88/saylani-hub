// src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../services/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import DashboardTable from '../components/Dashboard/DashboardTable';
import Notification from '../components/Notifications/Notification'; // optional usage
import { toast } from 'react-toastify';

const DashboardPage = () => {
  const [combinedData, setCombinedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (!user) {
        toast.info('Please login to access dashboard');
        navigate('/login');
      }
    });

    return () => unsubscribeAuth();
  }, [navigate]);

  useEffect(() => {
    if (!auth.currentUser) return;

    const userId = auth.currentUser.uid;

    // We will listen to 3 collections
    const collections = [
      { name: 'complaints', type: 'complaint' },
      { name: 'lost_found_items', type: 'lostfound' },
      { name: 'volunteers', type: 'volunteer' },
    ];

    const unsubscribes = [];

    collections.forEach(({ name, type }) => {
      const q = query(
        collection(db, name),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const newItems = snapshot.docs.map((doc) => ({
          id: doc.id,
          type,
          ...doc.data(),
        }));

        // Merge into combined data
        setCombinedData((prev) => {
          const filtered = prev.filter((item) => item.type !== type);
          return [...filtered, ...newItems].sort((a, b) => {
            const dateA = a.createdAt?.toMillis?.() || 0;
            const dateB = b.createdAt?.toMillis?.() || 0;
            return dateB - dateA; // newest first
          });
        });

        setLoading(false);
      });

      unsubscribes.push(unsubscribe);
    });

    return () => {
      unsubscribes.forEach((unsub) => unsub());
    };
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1 py-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 className="mb-4 text-center" style={{ color: '#0057a8' }}>
            Welcome to Saylani Mass IT Hub Dashboard
          </h2>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status" style={{ color: '#66b032' }}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Loading your activity...</p>
            </div>
          ) : (
            <>
              {combinedData.length === 0 ? (
                <div className="alert alert-info text-center">
                  No activity yet. Start by posting a complaint, lost & found item, or registering as a volunteer!
                </div>
              ) : (
                <DashboardTable data={combinedData} />
              )}
            </>
          )}

          {/* Optional: real-time notification example */}
          {/* You can show Notification component here when status changes */}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DashboardPage;