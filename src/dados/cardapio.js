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

const SABORES_LATA = ["Coca-Cola", "Guaraná", "Fanta Laranja", "Fanta Uva", "Sprite"];
const SABORES_1L = ["Coca-Cola", "Guaraná"];

export const CARDAPIO = [
  {
    id: "lanches",
    nome: "Lanches",
    aceitaAdicionais: true,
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
    itens: [
      { id: "refri-lata", nome: "Refrigerante lata 350ml", preco: 6.0, descricao: "Coca-Cola, Guaraná, Fanta Laranja, Fanta Uva ou Sprite", imagem: "refri-lata.jpg", escolha: { rotulo: "Sabor", titulo: "Escolha o sabor", opcoes: SABORES_LATA } },
      { id: "refri-1l", nome: "Refrigerante 1 litro", preco: 10.0, descricao: "Coca-Cola ou Guaraná", imagem: "refri-1l.jpg", escolha: { rotulo: "Sabor", titulo: "Escolha o sabor", opcoes: SABORES_1L } },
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
