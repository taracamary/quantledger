import React, { useEffect } from 'react';
import './Modal.scss';

const Modal = ({ isOpen, onClose, title, children }) => {
  // Управляем поведением страницы при открытии модалки
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden'; // Запрещаем скролл страницы на фоне
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = ''; // Возвращаем скролл при закрытии
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal" role="dialog" aria-modal="true">
      {/* Затемненный фон */}
      <div className="modal__overlay" onClick={onClose} />
      
      {/* Сама карточка окна */}
      <div className="modal__window">
        <div className="modal__header">
          <h3 className="modal__title">{title}</h3>
          <button className="modal__close" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>
        <div className="modal__body">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;