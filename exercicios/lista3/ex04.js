// 4. Crie um objeto onde cada chave é o nome de um item e o valor é a quantidade no inventário do jogador (ex: { espada: 1, poção: 5, escudo: 2 }). Use for...in para listar o inventário completo. Permita que o usuário informe um item para usar: reduza a quantidade em 1 ou exiba "item esgotado" se for zero.

const prompt = require("prompt-sync")();

let inventario = {
	espada: 3,
	pocaoVida: 5,
	magiaFogo: 2,
	escudo: 1,
	montaria: 0,
};

for (let i in inventario) {
	console.log(`${i}: ${inventario[i]}`);
}

console.log("\n");

let executando = true;

while (executando) {
	console.log(" ===========================");
	console.log("|  ESCOLHA UMA OPÇÃO ABAIXO |");
	console.log(" ===========================");
	console.log("|       1 - USAR ITEM       |");
	console.log("|       2 - VER INVENTÁRIO  |");
	console.log("|       3 - SAIR            |");
	console.log(" ===========================");

	let opcao = prompt("Digite sua escolha: ");

	switch (opcao) {
		case "1":
			let itens = Object.keys(inventario);
			console.log("\nESCOLHA UM ITEM");
			for (let i = 0; i < itens.length; i++) {
				console.log(`${i + 1} - ${itens[i]} (${inventario[itens[i]]})`);
			}

			let escolha = Number(prompt("\nDigite o número do item: "));

			if (escolha < 1 || escolha > itens.length) {
				console.log("OPÇÃO INVÁLIDA!");
				break;
			}

			let itemSelecionado = itens[escolha - 1];

			if (inventario[itemSelecionado] > 0) {
				inventario[itemSelecionado]--;

				console.log(`\n${itemSelecionado} utilizada!`);
				console.log(`Quantidade restante: ${inventario[itemSelecionado]}`);

				if (inventario[itemSelecionado] === 0) {
					console.log(`${itemSelecionado} esgotado!`);
				}
			} else {
				console.log(`${itemSelecionado} esgotado!`);
			}
			break;

		case "2":
			console.log(" ===========================");
			console.log("|         INVENTÁRIO        |");
			console.log(" ===========================");

			for (let item in inventario) {
				console.log(`${item}: ${inventario[item]}`);
			}

			break;
		case "3":
			executando = false;
			console.log("Saindo do inventário...");
			break;

		default:
			console.log("Opção inválida!");
	}
}
