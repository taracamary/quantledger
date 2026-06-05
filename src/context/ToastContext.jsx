import React, { createContext, useContext, useState, useCallback } from 'react';
import ToastContainer from '../components/Toast/Toast';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // useCallback нужен, чтобы функция не пересоздавалась при каждом рендере
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now(); // Уникальный ID для каждого тоста
    
    setToasts((prevToasts) => [...prevToasts, { id, message, type }]);

    // Автоматическое удаление через 3 секунды
    setTimeout(() => {
      setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      {/* Рендерим контейнер с тостами прямо внутри провайдера */}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};