import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db, auth } from '../../services/firebase';

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, 'complaints'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setComplaints(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const getBadgeClass = (status) => {
    if (status === 'Submitted') return 'bg-warning';
    if (status === 'In Progress') return 'bg-info';
    if (status === 'Resolved') return 'bg-success';
    return 'bg-secondary';
  };

  if (loading) return <p className="text-center">Loading complaints...</p>;

  return (
    <div className="card shadow border-0 mt-4">
      <div className="card-header text-white" style={{ backgroundColor: '#0057a8' }}>
        My Complaints
      </div>
      <div className="card-body p-0">
        {complaints.length === 0 ? (
          <p className="text-center py-4">No complaints submitted yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((comp) => (
                  <tr key={comp.id}>
                    <td>{comp.category}</td>
                    <td>{comp.description.substring(0, 80)}...</td>
                    <td>
                      <span className={`badge ${getBadgeClass(comp.status)}`}>
                        {comp.status}
                      </span>
                    </td>
                    <td>
                      {comp.createdAt?.toDate?.()
                        ? comp.createdAt.toDate().toLocaleDateString()
                        : 'N/A'}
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

export default ComplaintList;