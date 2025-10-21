import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext'; // 1. Імпортуємо наш хук
import './LoginPage.css';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAppContext();
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Імітація запиту на сервер
    setTimeout(() => {
      setIsLoading(false);
      if (password === '12345') {
        // 3. Викликаємо глобальну функцію login, щоб оновити стан у всьому додатку
        login({ name: 'User' }); // Можна передати будь-які дані про користувача
        navigate('/'); // Перенаправляємо на головну сторінку
      } else {
        // Для простоти, помилку логіну показуємо через alert,
        // але глобальна система повідомлень теж буде працювати
        alert('Неправильний пароль! Спробуйте "12345"');
      }
    }, 1500);
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Вхід</h2>
        <p>Щоб увійти, введіть пароль: <strong>12345</strong></p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Введіть пароль"
          autoComplete="current-password"
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Завантаження...' : 'Увійти'}
        </button>
      </form>
    </div>
  );
}

