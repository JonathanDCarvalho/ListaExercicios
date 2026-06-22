const prompt = require("prompt-sync")();

//10. Faça um programa que leia 7 nomes de pessoas e guarde-os em um vetor. No final, mostre uma listagem com todos os nomes informados, na ordem inversa daquela em que eles foram informados.

let numPessoas = 7;
let pessoas = [];

for (let i = 0; i < numPessoas; i++) {
	let nomes = prompt("Digite o nome: ");
	pessoas.push(nomes);
}

for (let i = pessoas.length - 1; i >= 0; i--) {
	console.log(pessoas[i]);
}
