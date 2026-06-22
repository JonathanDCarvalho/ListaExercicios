// 8. Crie um array de objetos representando produtos com nome, preço e quantidade. Use forEach para calcular o valor total em estoque de cada produto (preço × quantidade) e exibir um relatório. Ao final, exiba o valor total geral de todo o estoque.

let produtos = [
	{
		nome: "Arroz",
		preco: 14,
		quantidade: 30,
	},
	{
		nome: "Feijão",
		preco: 6,
		quantidade: 50,
	},
];

let valorTotalEstoque = 0;

console.log("==== RELATÓRIO DE ESTOQUE ====\n");

produtos.forEach((produto) => {
	let valorProduto = produto.preco * produto.quantidade;

	valorTotalEstoque += valorProduto;

	console.log(
		`${produto.nome} | Quantidade: ${produto.quantidade} | Valor em estoque: ${valorProduto.toLocaleString("pt-BR", {
			style: "currency",
			currency: "BRL",
		})}`,
	);
});

console.log("\n==== TOTAL GERAL ====");

console.log(
	valorTotalEstoque.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL",
	}),
);
