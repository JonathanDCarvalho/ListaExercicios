const prompt = require("prompt-sync")();

//2. Crie um programa que classifica a idade de uma pessoa em categorias (criança, adolescente, adulto, idoso) com base no valor fornecido, utilizando uma estrutura de controle if-else.

let idade = Number(prompt("Digite a sua idade: "));

if (!Number.isInteger(idade)) {
	console.log("Idade inválida, digite uma idade inteira");
} else if (idade < 0) {
	console.log("Idade inválida");
} else if (idade <= 12) {
	console.log("Criança");
} else if (idade <= 17) {
	console.log("Adolescente");
} else if (idade <= 59) {
	console.log("Adulto");
} else {
	console.log("Idoso");
}
