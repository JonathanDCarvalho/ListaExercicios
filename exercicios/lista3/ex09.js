// 9. Crie um array de objetos onde cada objeto representa um contato com nome, telefone e e-mail. Use forEach para listar todos os contatos formatados. Permita buscar um contato pelo nome usando for...of e exiba os dados encontrados ou uma mensagem de "não encontrado".

const prompt = require("prompt-sync")();

let contatos = [
	{
		nome: "Jonathan",
		telefone: "(19) 99999-1111",
		email: "jonathan@gmail.com",
	},
	{
		nome: "Maria",
		telefone: "(19) 99999-2222",
		email: "maria@gmail.com",
	},
	{
		nome: "João",
		telefone: "(19) 99999-3333",
		email: "joao@gmail.com",
	},
];

console.log("==== LISTA DE CONTATOS ====\n");

contatos.forEach((contato) => {
	console.log(`Nome: ${contato.nome}\n` + `Telefone: ${contato.telefone}\n` + `E-mail: ${contato.email}\n`);
});

let nomeBusca = prompt("Digite o nome do contato: ");

let encontrado = false;

for (const contato of contatos) {
	if (contato.nome.toLowerCase() === nomeBusca.toLowerCase()) {
		console.log("\n==== CONTATO ENCONTRADO ====");
		console.log(`Nome: ${contato.nome}`);
		console.log(`Telefone: ${contato.telefone}`);
		console.log(`E-mail: ${contato.email}`);

		encontrado = true;
		break;
	}
}

if (!encontrado) {
	console.log("Contato não encontrado.");
}
