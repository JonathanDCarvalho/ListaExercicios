const prompt = require("prompt-sync")();

//8. Crie um programa que calcula o fatorial de um número fornecido pelo usuário utilizando um loop for ou while.

let fatorial = 1;

let num = parseInt(prompt("Digite um número: "));

if (isNaN(num)) {
	console.log("Digite um número válido");
} else if (num < 0) {
	console.log("Não existe fatorial de número negativo");
} else {
	for (let i = num; i > 1; i--) {
		fatorial *= i;
	}

	console.log(`O fatorial de ${num} é: ${fatorial}`);
}
