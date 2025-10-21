import React from 'react';
import { useAppContext } from '../context/AppContext'; // 1. Імпортуємо наш хук
import './ProductList.css';

export default function ProductList({ products }) {
  const { addToCart } = useAppContext(); // 2. Дістаємо функцію з глобального сховища

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.imageUrl} alt={product.name} className="product-image" />
          <h3 className="product-name">{product.name}</h3>
          <p className="product-price">{product.price} грн</p>
          {/* 3. Додаємо кнопку і прив'язуємо до неї глобальну функцію */}
          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
          >
            Додати в кошик
          </button>
        </div>
      ))}
    </div>
  );
}

