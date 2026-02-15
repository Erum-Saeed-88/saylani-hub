// src/components/Volunteer/VolunteerList.jsx
import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../../services/firebase';

const VolunteerList = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'volunteers'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setVolunteers(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <p className="text-center py-4">Loading volunteers...</p>;

  return (
    <div className="card shadow border-0 mt-4">
      <div className="card-header text-white" style={{ backgroundColor: '#0057a8' }}>
        Volunteer Registrations (Admin View)
      </div>
      <div className="card-body p-0">
        {volunteers.length === 0 ? (
          <p className="text-center py-4">No volunteers registered yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>Name/Email</th>
                  <th>Event</th>
                  <th>Availability</th>
                  <th>Status</th>
                  <th>Registered On</th>
                </tr>
              </thead>
              <tbody>
                {volunteers.map((vol) => (
                  <tr key={vol.id}>
                    <td>{vol.name || vol.userId.substring(0, 8) + '...'}</td>
                    <td>{vol.eventName}</td>
                    <td>{vol.availability}</td>
                    <td>
                      <span className="badge bg-success">{vol.status}</span>
                    </td>
                    <td>
                      {vol.createdAt?.toDate?.()
                        ? vol.createdAt.toDate().toLocaleDateString()
                        : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default VolunteerList;