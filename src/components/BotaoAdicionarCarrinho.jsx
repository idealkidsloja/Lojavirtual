import React from 'react';
// IMPORTAÇÃO CORRETA: Importar o hook customizado (useCart)
import { useCart } from "../context/CartContext"; 

export default function BotaoAdicionarCarrinho({ produto }) {
  // CORREÇÃO: Usar o hook useCart() para extrair a função 'adicionar'
  const { adicionar } = useCart();

  return (
    <button
      onClick={() => adicionar(produto)}
      className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 font-semibold transition duration-300 transform hover:scale-[1.03]"
    >
      Adicionar ao carrinho
    </button>
  );
}