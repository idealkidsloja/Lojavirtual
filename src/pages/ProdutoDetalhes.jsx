import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ProdutoDetalhes() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);

  useEffect(() => {
    async function fetchProduto() {
      try {
        const { data } = await api.get(`/produtos/${id}`);
        setProduto(data);
      } catch (err) {
        console.error('Erro ao carregar produto', err);
      }
    }
    fetchProduto();
  }, [id]);

  if (!produto) return <p className="p-8">Carregando...</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">{produto.nome}</h1>
      <p className="mt-4 text-gray-700">{produto.descricao}</p>
      <p className="mt-2 font-semibold">Preço: R${produto.preco}</p>
    </div>
  );
}
