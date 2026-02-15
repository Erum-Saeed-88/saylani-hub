// src/components/Notifications/Notification.jsx
import React from 'react';

const Notification = ({ message, type = 'info', onClose }) => {
  // type: 'success', 'error', 'info', 'warning'

  const typeStyles = {
    success: { bg: '#66b032', text: 'text-white' },
    error: { bg: '#dc3545', text: 'text-white' },
    info: { bg: '#0057a8', text: 'text-white' },
    warning: { bg: '#ffc107', text: 'text-dark' },
  };

  const style = typeStyles[type] || typeStyles.info;

  return (
    <div
      className={`alert alert-dismissible fade show d-flex align-items-center ${style.bg} ${style.text}`}
      role="alert"
      style={{ marginBottom: '1rem', borderRadius: '8px' }}
    >
      <div className="flex-grow-1">{message}</div>
      {onClose && (
        <button
          type="button"
          className="btn-close btn-close-white"
          aria-label="Close"
          onClick={onClose}
        ></button>
      )}
    </div>
  );
};

export default Notification;