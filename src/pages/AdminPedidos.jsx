import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPedidos() {
      try {
        const { data } = await api.get("/api/pedidos/admin");
        setPedidos(data);
      } catch (err) {
        console.error("Erro ao carregar pedidos admin", err);
        alert("Acesso negado.");
      } finally {
        setLoading(false);
      }
    }
    fetchPedidos();
  }, []);

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Todos os Pedidos (Admin)</h1>
      {pedidos.length === 0 ? (
        <p>Nenhum pedido encontrado.</p>
      ) : (
        pedidos.map(pedido => (
          <div key={pedido._id} className="border p-4 mb-4 rounded shadow bg-white">
            <p className="font-semibold">Pedido: {pedido._id}</p>
            <p className="text-sm text-gray-600">Usuário: {pedido.usuario.nome}</p>
            <ul className="mb-2">
              {pedido.itens.map(item => (
                <li key={item._id} className="text-sm">
                  {item.produto.nome} — Qtd: {item.quantidade}
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500">Data: {new Date(pedido.createdAt).toLocaleString()}</p>
          </div>
        ))
      )}
    </div>
  );
}
