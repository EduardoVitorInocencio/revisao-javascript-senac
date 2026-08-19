/*
  EXERCÍCIO 08 — CATÁLOGO DE PRODUTOS
*/

// TODO:
// Crie um array chamado produtos com pelo menos 5 objetos.
//
// Cada produto deve possuir:
// id
// nome
// preco
// categoria
// emEstoque

const produtos = [
  {
    id: 1,
    nome: "Notebook",
    preco: 3500.00,
    categoria: "Eletrônicos",
    emEstoque: true
  },
  {
    id: 2,
    nome: "Celular",
    preco: 2200.00,
    categoria: "Eletrônicos",
    emEstoque: true
  },
  {
    id: 3,
    nome: "Cadeira Gamer",
    preco: 1200.00,
    categoria: "Móveis",
    emEstoque: false
  },
  {
    id: 4,
    nome: "Teclado Mecânico",
    preco: 450.00,
    categoria: "Periféricos",
    emEstoque: true
  },
  {
    id: 5,
    nome: "Mouse Sem Fio",
    preco: 180.00,
    categoria: "Periféricos",
    emEstoque: true
  }
];

// TODO:
// Percorra o array com for, for...of ou forEach().
//in - acessa os índices do array
//of - acessa os valores do array (mais detalhado)
for (prod in produtos){
  console.log(prod)
}

for (prod of produtos){
  console.log(prod)
}

//for each
function showProducts(prod){
  console.log(prod)
}

produtos.forEach(showProducts)

// TODO:
// Para cada item, mostre no console uma frase formatada
// contendo as informações do produto.

produtos.forEach(produto => {
  console.log(
    `Produto: ${produto.nome} | Preço: R$ ${produto.preco.toFixed(2)} | ` +
    `Categoria: ${produto.categoria} | ` +
    `Em estoque: ${produto.emEstoque ? "Sim" : "Não"}`
  );
});

for (const prod of produtos){
  let message = `${prod.id} - ${prod.nome} 
  | Categoria: ${produto.categoria}
  | Preço: R$${prod.preco}
  | Em Estoque: ${produto.emEstoque ? "Sim" : "Não"}`

  console.log(message)
}