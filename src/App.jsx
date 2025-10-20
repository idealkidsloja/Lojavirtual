import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProdutoForm from './pages/ProdutoForm';
import Carrinho from './pages/Carrinho';
import Checkout from './pages/Checkout';
import MeusPedidos from './pages/MeusPedidos';
import AdminPedidos from './pages/AdminPedidos';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home'; // Assuming you have a Home page to render as your main page.

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/carrinho" element={<PrivateRoute><Carrinho /></PrivateRoute>} />
      <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
      <Route path="/admin/produtos/editar/:id" element={<PrivateRoute><ProdutoForm /></PrivateRoute>} />
      <Route path="/meus-pedidos" element={<PrivateRoute><MeusPedidos /></PrivateRoute>} />
      <Route path="/admin/pedidos" element={<PrivateRoute><AdminPedidos /></PrivateRoute>} />
    </Routes>
  );
}

export default App;
