import React from 'react';
import './App.css';
import Home from './components/Home';
import About from './components/About';
import Calculator from './components/Calculator';
import LoginPage from './components/LoginPage';
import ProductsPage from './components/ProductsPage';
import CartPage from './components/CartPage'; // <-- 1. ІМПОРТУЄМО СТОРІНКУ КОШИКА
import { Routes, Route, Link } from 'react-router-dom';
import { useAppContext } from './context/AppContext';
import Notification from './components/Notification';

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
    <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
  </svg>
);

function App() {
  const { user, cart } = useAppContext();

  return (
    <div className="App">
      <header className="app-header">
        <nav>
          <Link to="/" style={{ marginRight: '15px' }}>Головна</Link>
          <Link to="/products" style={{ marginRight: '15px' }}>Товари</Link>
          <Link to="/about" style={{ marginRight: '15px' }}>Про нас</Link>
          <Link to="/calculator" style={{ marginRight: '15px' }}>Калькулятор</Link>
          {user ? (
            <span className="user-greeting">Вітаємо, {user.name}!</span>
          ) : (
            <Link to="/login">Вхід</Link>
          )}
        </nav>
        
        <div className="header-controls">
          {}
          <Link to="/cart" className="cart-widget-link">
            <div className="cart-widget">
              <CartIcon />
              {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
            </div>
          </Link>
        </div>
      </header>
      <hr />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cart" element={<CartPage />} /> {}
        </Routes>
      </main>
      <Notification />
    </div>
  );
}

export default App;