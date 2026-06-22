// 1. Crie um objeto representando um produto com as propriedades: nome, preço, categoria e quantidade em estoque. Use for...in para percorrer e exibir todas as propriedades e seus valores. Em seguida, adicione uma nova propriedade desconto ao objeto e exiba o preço final calculado.

let produto = {
	nome: "Notebook",
	preco: 2500,
	categoria: "Informática",
	quantidadeEstoque: 30,
};

for (let i in produto) {
	console.log(`${i}: ${produto[i]}`);
}

produto.desconto = 15;
let precoFinal = produto.preco * (1 - produto.desconto / 100);

console.log(
	`Preço final: ${precoFinal.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL",
	})}`,
);
