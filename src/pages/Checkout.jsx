// Em Carrinho.jsx e Checkout.jsx
import { CartContext } from "../context/CartContext";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { carrinho, limpar } = CartContext();
  const navigate = useNavigate();

  const handlePedido = async () => {
    try {
      const itens = carrinho.map(p => ({
        produtoId: p._id,
        quantidade: p.quantidade
      }));

      await api.post("/api/pedidos", { itens });

      alert("Pedido realizado com sucesso!");
      limpar();
      navigate("/produtos");
    } catch (err) {
      console.error("Erro ao finalizar pedido", err);
      alert("Erro ao finalizar pedido.");
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Confirmação de Pedido</h2>
      <p>Você tem {carrinho.length} item(ns) no carrinho.</p>
      <button
        onClick={handlePedido}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        Confirmar Pedido
      </button>
    </div>
  );
}
