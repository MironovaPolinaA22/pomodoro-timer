import React from 'react';

interface NotificationProps {
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="notification" onClick={(e) => e.stopPropagation()}>
        <div>{message}</div>
        <button onClick={onClose} style={{ marginTop: '10px' }}>ОК</button>
      </div>
    </div>
  );
};

export default Notification;
