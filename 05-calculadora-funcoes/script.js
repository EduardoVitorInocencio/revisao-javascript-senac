/*
  EXERCÍCIO 05 — CALCULADORA UTILIZANDO FUNÇÕES
*/

function somar(a, b) {
  return a + b
}

function subtrair(a, b) {
  return a - b
}

function multiplicar(a, b) {
  return a * b
}

function dividir(a, b) {
  if (b === 0) {
    return "Não é possível dividir por zero";
  }

  return a / b;
}

function calcular(a, b, operacao) {
  switch (operacao) {
  case "soma":
    return somar(a, b)
  
  case "subtrair":
    return subtrair(a, b)

  case "multiplicar":
    return multiplicar(a, b)

  case "dividir":
    return dividir(a,b)

  default:
    return "Erro! Operação inválida!"
  
}
}

// TODO:
// Faça alguns testes com calcular().

console.log(calcular(10,5,"soma"))
console.log(calcular(2,2, "multiplicar"))
console.log(calcular(6,2, "dividir"))
console.log(calcular(100,90, "subtrair"))