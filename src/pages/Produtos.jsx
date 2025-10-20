import React, { useEffect, useState } from "react";
import api from "../api/apiClient";
import ProductCard from "../components/ProductCard";

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchProdutos() {
    try {
      const res = await api.get("/api/produtos");
      setProdutos(res.data);
    } catch (err) {
      console.error("Erro ao buscar produtos:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleDelete = async (id) => {
    const confirmar = window.confirm("Tem certeza que deseja excluir este produto?");
    if (!confirmar) return;

    try {
      await api.delete(`/api/produtos/${id}`);
      setProdutos(produtos.filter(p => p._id !== id));
    } catch (err) {
      console.error("Erro ao excluir produto:", err);
      alert("Erro ao excluir produto.");
    }
  };

  useEffect(() => {
    fetchProdutos();
  }, []);

  if (loading) return <div className="p-4">Carregando...</div>;

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {produtos.map(p => (
        <ProductCard key={p._id} product={p} onDelete={handleDelete} />
      ))}
    </div>
  );
}
