// Preços do cardápio impresso.
// Foto: arquivo em public/img/lanches/ + campo "imagem". Sem foto, usa a padrão.
// "escolha": opção obrigatória com uma escolha (ex.: sabor).

export const ADICIONAIS = [
  { id: "hamburguer", nome: "Hambúrguer", preco: 3.0 },
  { id: "salsicha", nome: "Salsicha", preco: 2.0 },
  { id: "ovo", nome: "Ovo", preco: 2.0 },
  { id: "calabresa", nome: "Calabresa", preco: 3.0 },
  { id: "frango", nome: "Frango", preco: 3.0 },
  { id: "bacon", nome: "Bacon", preco: 3.0 },
];

const ESCOLHA_LANCHE = {
  rotulo: "Com",
  titulo: "Incluso no lanche",
  opcoes: ["Catupiry", "Cheddar"],
};

export const CARDAPIO = [
  {
    id: "lanches",
    nome: "Lanches",
    aceitaAdicionais: true,
    aceitaObservacao: true,
    escolha: ESCOLHA_LANCHE,
    itens: [
      { id: "especial-da-casa", nome: "Especial da Casa", preco: 23.0, descricao: "2 hambúrgueres, frango desfiado, 2 ovos, bacon, calabresa, salsicha, queijo, presunto e salada", imagem: "especial-da-casa.jpg" },
      { id: "barao", nome: "Barão", preco: 18.0, descricao: "Hambúrguer, frango desfiado, ovo, bacon, salsicha, queijo, presunto e salada", imagem: "foto-2.jpg" },
      { id: "t-burguer", nome: "T-Burguer", preco: 16.0, descricao: "3 hambúrgueres, ovo, salsicha, queijo, presunto e salada", imagem: "especial-da-casa.jpg" },
      { id: "calafrango", nome: "Calafrango", preco: 15.0, descricao: "Hambúrguer, frango desfiado, calabresa, ovo, queijo, presunto e salada", imagem: "foto-1.jpg" },
      { id: "francatupiry", nome: "Francatupiry", preco: 14.0, descricao: "Hambúrguer, frango desfiado, catupiry, queijo, presunto e salada", imagem: "foto-2.jpg" },
      { id: "tita-lanches", nome: "Tita Lanches", preco: 13.0, descricao: "Hambúrguer, frango desfiado, ovo, queijo, presunto e salada", imagem: "tita-lanches.jpg" },
      { id: "duplo", nome: "Duplo", preco: 13.0, descricao: "2 hambúrgueres, salsicha, queijo, presunto e salada", imagem: "duplo.jpg" },
      { id: "bacon", nome: "Bacon", preco: 12.0, descricao: "Hambúrguer, bacon, queijo, presunto e salada", imagem: "foto-7.jpg" },
      { id: "calabresa", nome: "Calabresa", preco: 12.0, descricao: "Hambúrguer, calabresa, queijo, presunto e salada", imagem: "calabresa.jpg" },
    ],
  },
  {
    id: "bebidas",
    nome: "Bebidas",
    aceitaAdicionais: false,
    aceitaObservacao: false,
    itens: [
      { id: "coca-lata", nome: "Coca-Cola lata", preco: 6.0, descricao: "Lata 350ml", imagem: "lata-coca.jpg" },
      { id: "guarana-lata", nome: "Guaraná lata", preco: 6.0, descricao: "Lata 350ml", imagem: "lata-guarana.jpg" },
      { id: "fanta-laranja-lata", nome: "Fanta Laranja lata", preco: 6.0, descricao: "Lata 350ml", imagem: "lata-fanta-laranja.jpg" },
      { id: "fanta-uva-lata", nome: "Fanta Uva lata", preco: 6.0, descricao: "Lata 350ml", imagem: "lata-fanta-uva.jpg" },
      { id: "sprite-lata", nome: "Sprite lata", preco: 6.0, descricao: "Lata 350ml", imagem: "lata-sprite.jpg" },
      { id: "coca-1l", nome: "Coca-Cola 1 litro", preco: 10.0, descricao: "Garrafa 1 litro", imagem: "1l-coca.jpg" },
      { id: "guarana-1l", nome: "Guaraná 1 litro", preco: 10.0, descricao: "Garrafa 1 litro", imagem: "1l-guarana.jpg" },
    ],
  },
  // TODO: itens dos cuscuzes (categoria vazia não aparece)
  { id: "cuscuzes", nome: "Cuscuzes", aceitaAdicionais: false, itens: [] },
];

export const categoriasVisiveis = () => CARDAPIO.filter((c) => c.itens.length > 0);

export function acharItem(id) {
  for (const categoria of CARDAPIO) {
    const item = categoria.itens.find((i) => i.id === id);
    if (item) return { item, categoria };
  }
  return null;
}
