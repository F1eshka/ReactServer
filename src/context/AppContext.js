import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [notification, setNotification] = useState(null);

  const login = (userData) => {
    setUser(userData);
    setNotification({ type: 'success', message: `Вітаємо, ${userData.name}!` });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setTotalPrice(0);
  };

  const addToCart = (product) => {
    if (!user) {
      setNotification({
        type: 'auth',
        message: 'Будь ласка, увійдіть в акаунт, щоб додати товар.',
        buttons: [{ text: 'Увійти', action: '/login' }]
      });
      return;
    }
    const cartItem = { ...product, cartItemId: Date.now() + Math.random() };
    setCart(prevCart => [...prevCart, cartItem]);
    setTotalPrice(prevTotal => prevTotal + product.price);
    
    setNotification({
      type: 'success',
      message: `Товар "${product.name}" додано до кошику.`,
      buttons: [
        { text: 'До кошику', action: '/cart' },
        { text: 'Продовжити', action: 'close' }
      ]
    });
  };

  const removeFromCart = (cartItemId) => {
    const itemToRemove = cart.find(item => item.cartItemId === cartItemId);
    if (itemToRemove) {
      setTotalPrice(prevTotal => prevTotal - itemToRemove.price);
    }
    setCart(prevCart => prevCart.filter(item => item.cartItemId !== cartItemId));
  };

  const confirmClearCart = () => {
    setCart([]);
    setTotalPrice(0);
    setNotification({ type: 'success', message: 'Кошик успішно очищено.' });
  };

  const promptClearCart = () => {
    setNotification({
      type: 'confirm',
      message: `Ви підтверджуєте видалення кошику з ${cart.length} товарами на ${totalPrice} грн?`,
      buttons: [
        { text: 'Так, видалити', action: confirmClearCart },
        { text: 'Ні, скасувати', action: 'close' }
      ]
    });
  };

  const hideNotification = () => {
    setNotification(null);
  };

  const value = {
    user,
    cart,
    totalPrice,
    notification,
    login,
    logout,
    addToCart,
    removeFromCart,
    promptClearCart,
    hideNotification, 
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  return useContext(AppContext);
}

