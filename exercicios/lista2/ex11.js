const prompt = require("prompt-sync")();

//11. Crie um programa que leia o nome e a idade de 9 pessoas e guarde esses valores em dois vetores, em posições relacionadas. No final, mostre uma listagem contendo apenas os dados das pessoas menores de idade.

let nomes = [];
let idades = [];

for (let i = 0; i < 9; i++) {
	nomes[i] = prompt(`Nome da pessoa ${i + 1}: `);
	idades[i] = Number(prompt(`Idade da pessoa ${i + 1}: `));
}

console.log("\nMenores de idade:");

for (let i = 0; i < 9; i++) {
	if (idades[i] < 18) {
		console.log(`${nomes[i]} - ${idades[i]} anos`);
	}
}
