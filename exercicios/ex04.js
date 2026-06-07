const prompt = require("prompt-sync")();

//4. Crie um menu interativo no console que oferece ao usuário a escolha de três opções. Utilize switch-case para implementar a lógica de cada opção selecionada.

console.log(" ========================");
console.log("| Opções:                |");
console.log("|  1 - Somar             |");
console.log("|  2 - Subtrair          |");
console.log("|  3 - Dividir           |");
console.log(" ========================");

let option = Number(prompt("Digite uma das opções acima: "));
let valor1;
let valor2;

if (option >= 1 && option <= 3) {
	valor1 = parseFloat(prompt("Digite o primeiro valor: "));
	valor2 = parseFloat(prompt("Digite o segundo valor: "));
}

switch (option) {
	case 1:
		console.log(`Resultado da soma: ${valor1 + valor2}`);
		break;
	case 2:
		console.log(`Resultado da subtração: ${valor1 - valor2}`);
		break;
	case 3:
		if (valor2 === 0) {
			console.log("Divisão inválida");
			break;
		}
		console.log(`Resultado da divisão: ${valor1 / valor2}`);
		break;
	default:
		console.log("Opção inválida");
}
