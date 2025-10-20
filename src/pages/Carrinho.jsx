// Em Carrinho.jsx e Checkout.jsx
import { CartContext } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
export default function Carrinho() {
  const { carrinho, remover } = CartContext();
  const navigate = useNavigate();

  const total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Seu Carrinho</h1>

      {carrinho.length === 0 ? (
        <p>Carrinho vazio</p>
      ) : (
        <>
          {carrinho.map(item => (
            <div key={item._id} className="border-b py-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{item.nome}</p>
                <p>Qtd: {item.quantidade}</p>
                <p className="text-sm text-gray-600">R$ {item.preco}</p>
              </div>
              <button
                onClick={() => remover(item._id)}
                className="text-red-600 hover:underline"
              >
                Remover
              </button>
            </div>
          ))}

          <p className="mt-4 font-bold">Total: R$ {total.toFixed(2)}</p>

          <button
            onClick={() => navigate('/checkout')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Finalizar pedido
          </button>
        </>
      )}
    </div>
  );
}
