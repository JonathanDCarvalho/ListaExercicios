const prompt = require("prompt-sync")();

//1. Escreva um programa que recebe um número inteiro e verifica se ele é par ou ímpar utilizando uma estrutura de controle if.

let num = Number(prompt("Digite um número inteiro: "));
if (!Number.isInteger(num)) {
	console.log("Número inválido, digite um número inteiro");
} else if (num % 2 === 0) {
	console.log("É par");
} else {
	console.log("É ímpar");
}
