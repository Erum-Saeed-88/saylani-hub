// src/components/common/StatusBadge.jsx
import React from 'react';

const StatusBadge = ({ status }) => {
  const getStyle = () => {
    switch (status?.toLowerCase()) {
      case 'submitted':
      case 'pending':
      case 'registered':
        return 'bg-warning text-dark';
      case 'in progress':
        return 'bg-info text-white';
      case 'resolved':
      case 'found':
        return 'bg-success text-white';
      case 'rejected':
      case 'cancelled':
        return 'bg-danger text-white';
      default:
        return 'bg-secondary text-white';
    }
  };

  return (
    <span className={`badge rounded-pill px-3 py-2 ${getStyle()}`}>
      {status || 'Unknown'}
    </span>
  );
};

export default StatusBadge;