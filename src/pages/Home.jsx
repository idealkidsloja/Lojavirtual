// ARQUIVO: src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard'; // Seu card individual
import { mockProducts } from '../data/mockProducts'; // Dados simulados

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula a chamada à API para a entrega (1 segundo de atraso)
    setTimeout(() => {
      setProducts(mockProducts); 
      setLoading(false);
    }, 1000); 
  }, []); 

  if (loading) {
    return (
      <div className="text-center p-8">
        <h1>Carregando Catálogo...</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Explore Nossa Loja</h1>
      
      {products.length === 0 ? (
        <p className="text-center text-gray-500">Nenhum produto em estoque.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            // Usa o ProductCard para renderizar cada item
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}