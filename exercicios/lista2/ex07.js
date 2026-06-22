const prompt = require("prompt-sync")();

//7. Fazer um algoritmo para receber números decimais até que o usuário digite 0 e fazer a média aritmética desses números.

let numero;
let soma = 0;
let i = 0;

do {
	numero = parseFloat(prompt("Digite um número: "));

	if (numero !== 0) {
		soma += numero;
		i++;
	}
} while (numero !== 0);

if (i > 0) {
	console.log(`Média: ${(soma / i).toFixed(2)}`);
} else {
	console.log("Nenhum número foi digitado");
}
