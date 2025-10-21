import React, { useState, useEffect } from 'react';
import GroupsWidget from './GroupsWidget';
import ProductList from './ProductList'; 
import { productGroups, allProducts } from '../mockData'; 
import './ProductsPage.css'; 

export default function ProductsPage() {
  const [groups, setGroups] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setGroups(productGroups);
    setProducts(allProducts);
  }, []);

  return (
    <div>
      <h1>Каталог товарів</h1>
      
      <div className="products-page-layout">
        {}
        <aside className="sidebar">
          <GroupsWidget groups={groups} />
        </aside>

        {}
        <main className="main-content">
          <ProductList products={products} />
        </main>
      </div>
    </div>
  );
}

