import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProdutoForm from './pages/ProdutoForm';
import Carrinho from './pages/Carrinho';
import Checkout from './pages/Checkout';
import MeusPedidos from './pages/MeusPedidos';
import AdminPedidos from './pages/AdminPedidos';
import PrivateRoute from './components/PrivateRoute';
// ✅ DEVE PROCURAR AQUI (AO LADO DELE)
import Home from './Home';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './assets/styles.css'; // estilos globais do protótipo

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/carrinho"
            element={<PrivateRoute><Carrinho /></PrivateRoute>}
          />
          <Route
            path="/checkout"
            element={<PrivateRoute><Checkout /></PrivateRoute>}
          />
          <Route
            path="/admin/produtos/editar/:id"
            element={<PrivateRoute><ProdutoForm /></PrivateRoute>}
          />
          <Route
            path="/meus-pedidos"
            element={<PrivateRoute><MeusPedidos /></PrivateRoute>}
          />
          <Route
            path="/admin/pedidos"
            element={<PrivateRoute><AdminPedidos /></PrivateRoute>}
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
