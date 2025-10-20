import React, { useContext } from "react";
import { Link } from "react-router-dom";
//import { CartContext } from "../context/CartContext";
//import BotaoAdicionarCarrinho from "./BotaoAdicionarCarrinho";


export default function ProductCard({ product }) {
  //const { addToCart } = useContext(CartContext);
  return (
    <div className="border rounded p-3 flex flex-col">
      <Link to={`/produto/${product._id}`} className="flex-1">
        <img src={product.url || "/placeholder.png"} alt={product.nome} className="w-full h-48 object-cover mb-2" />
        <h3 className="font-semibold">{product.nome}</h3>
        <p className="text-sm">{product.descricao?.slice(0,80)}...</p>
      </Link>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-bold">R$ {product.preco.toFixed(2)}</span>
        {/* Comentado para remover dependência do carrinho: // onClick={() => addToCart(product)} */}
        <button className="px-3 py-1 bg-green-600 text-white rounded">Adicionar</button>
      </div>
    </div>
  );
}
