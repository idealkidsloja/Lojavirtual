// ARQUIVO: src/data/mockProducts.js
export const mockProducts = [
  {
    _id: "66579d40b0f94883b28b6d85", // Use um ID fictício com este formato
    nome: "Boneco Pinguim de Pelúcia",
    preco: 49.90,
    descricao: "Pelúcia macia e hipoalergênica. Tamanho ideal para abraços e fácil de transportar.",
    // Se a sua API retorna 'url' no nível do produto, use-a.
    // Se a sua API retorna um array de 'imagens' (como na sua documentação), ajuste para o que o seu ProductCard espera:
    url: "https://via.placeholder.com/300x300?text=Produto+1" 
  },
  {
    _id: "66579d40b0f94883b28b6d86",
    nome: "Vestido Floral Mágico",
    preco: 75.00,
    descricao: "Vestido com estampa de flores e tecido leve para o verão. Conforto e estilo para brincar.",
    url: "https://via.placeholder.com/300x300?text=Produto+2"
  }
];