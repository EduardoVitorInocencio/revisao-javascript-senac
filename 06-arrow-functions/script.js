/*
  EXERCÍCIO 06 — ARROW FUNCTIONS
*/

// TODO:
// Reescreva as funções abaixo utilizando arrow functions.

function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "Não é possível dividir por zero";
  }

  return a / b;
}

// TODO:
// Identifique quais funções podem utilizar retorno implícito.

// TODO:
// Crie uma arrow function calcular() mantendo o comportamento do exercício anterior.

const somar = (a,b) => a + b;
const subtrair = (a,b) => a - b;
const multiplicar = (a,b) => a * b;
const dividir = (a,b) => b===0? 'ERRO': a/b;
const dividir = (a,b) => {
  if (b === 0) {
    return "Não é possível dividir por zero";
  }

  return a / b;
}

const calcular = (a, b, operacao) => {
  if (operacao === "soma") return somar (a, b);
  if (operacao === "subtracao") return subtraur (a, b);
  if (operacao === "multiplicar") return multiplicar (a, b);
  if (operacao === "dividir") return divdir (a, b);

  return "Operação desconhecida"
}
