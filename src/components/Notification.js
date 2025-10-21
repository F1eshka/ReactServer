import React from 'react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './Notification.css';

export default function Notification() {
  const { notification, hideNotification } = useAppContext();
  const navigate = useNavigate();

  if (!notification) {
    return null;
  }

  const handleButtonClick = (action) => {
    if (typeof action === 'string') {
      if (action === 'close') {
        hideNotification();
      } else if (action.startsWith('/')) {
        navigate(action);
        hideNotification();
      }
    } else if (typeof action === 'function') {
      // Якщо дія - це функція, просто виконуємо її
      action();
      // Функція сама вирішить, закривати повідомлення чи ні
      // У нашому випадку confirmClearCart сама встановить нове повідомлення
    }
  };

  // Додаємо новий клас для повідомлень-підтверджень, наприклад 'confirm'
  const notificationClasses = `notification show ${notification.type}`;

  return (
    <div className={notificationClasses}>
      <p>{notification.message}</p>
      {notification.buttons && (
        <div className="notification-buttons">
          {notification.buttons.map((button, index) => (
            <button key={index} onClick={() => handleButtonClick(button.action)}>
              {button.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

