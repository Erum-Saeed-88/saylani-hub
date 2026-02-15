import React from 'react';

// This is a placeholder – in real app, fetch all 3 collections and combine
// For demo/hackathon, show sample or integrate real data from parent

const DashboardTable = ({ data = [] }) => {
  // data = [{ type: 'complaint/lostfound/volunteer', ...item }]

  const getTypeColor = (type) => {
    if (type === 'complaint') return 'bg-primary';
    if (type === 'lostfound') return 'bg-success';
    if (type === 'volunteer') return 'bg-info';
    return 'bg-secondary';
  };

  return (
    <div className="card shadow border-0">
      <div className="card-header text-white" style={{ backgroundColor: '#0057a8' }}>
        Dashboard Overview
      </div>
      <div className="card-body p-0">
        {data.length === 0 ? (
          <p className="text-center py-4">No activity yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Title/Name</th>
                  <th>Description/Details</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, idx) => (
                  <tr key={idx}>
                    <td>
                      <span className={`badge ${getTypeColor(item.type)}`}>
                        {item.type.toUpperCase()}
                      </span>
                    </td>
                    <td>{item.title || item.event || item.category || '—'}</td>
                    <td>{(item.description || item.availability || '').substring(0, 60)}...</td>
                    <td>
                      <span className="badge bg-secondary">{item.status || 'N/A'}</span>
                    </td>
                    <td>{item.createdAt || '—'}</td>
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

export default DashboardTable;