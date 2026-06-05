import React from 'react';
import './Toast.scss';

const ToastContainer = ({ toasts, onClose }) => {
  // Иконки для разных типов уведомлений
  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
  };

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item toast-item--${toast.type}`}>
          <span className="toast-item__icon">{icons[toast.type]}</span>
          <p className="toast-item__message">{toast.message}</p>
          <button className="toast-item__close" onClick={() => onClose(toast.id)}>
            &times;
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;