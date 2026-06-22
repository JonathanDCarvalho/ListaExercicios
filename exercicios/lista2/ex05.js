const prompt = require("prompt-sync")();

//5. Escreva um programa que calcula o Índice de Massa Corporal (IMC) de uma pessoa e determina a categoria de peso (baixo peso, peso normal, sobrepeso, obesidade) utilizando if-else.

console.log(" =====================================");
console.log("| Tabela:                             |");
console.log("| Abaixo de 18,5 -> Abaixo do Peso    |");
console.log("| 18,5 até 24,9 -> Peso Normal        |");
console.log("| 25,0 até 29,9 -> Sobrepeso          |");
console.log("| 30,0 até 34,9 -> Obesidade grau I   |");
console.log("| 35,0 até 39,9 -> Obesidade grau II  |");
console.log("| 40 ou mais -> Obesidade grau III    |");
console.log(" =====================================");

// Fórmula IMC = peso / (altura * altura)

let peso = parseFloat(prompt("Digite seu peso: ").replace(",", "."));
let altura = parseFloat(prompt("Digite sua altura em centímetros(cm): ")) / 100;

let imc = peso / (altura * altura);

console.log(`Seu IMC: ${imc.toFixed(2)}`);

if (imc < 18.5) {
	console.log("Abaixo do Peso");
} else if (imc < 25) {
	console.log("Peso Normal");
} else if (imc < 30) {
	console.log("Sobrepeso");
} else if (imc < 35) {
	console.log("Obesidade grau I");
} else if (imc < 40) {
	console.log("Obesidade grau II");
} else {
	console.log("Obesidade grau III");
}
