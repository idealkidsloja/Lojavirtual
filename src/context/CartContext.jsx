// src/context/CarrinhoContext.jsx
import { createContext, useState, useContext } from "react";

// 1. Crie e exporte o Contexto
export const CartContext = createContext();

// 2. Crie e exporte o Provider
export function CartProvider({ children }) {
  const [carrinho, setCarrinho] = useState([]);

  const adicionar = (produto) => {
    const existe = carrinho.find(p => p._id === produto._id);
    if (existe) {
      setCarrinho(carrinho.map(p =>
        p._id === produto._id ? { ...p, quantidade: p.quantidade + 1 } : p
      ));
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }]);
    }
  };

  const remover = (id) => {
    setCarrinho(carrinho.filter(p => p._id !== id));
  };

  const limpar = () => setCarrinho([]);

  return (
    <CartContext.Provider value={{ carrinho, adicionar, remover, limpar }}>
      {children}
    </CartContext.Provider>
  );
}

// 3. Crie e exporte o hook
export const useCarrinho = () => {
    return useContext(CartContext);
};