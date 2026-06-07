// 21. Suponha que você tem um array de objetos onde cada objeto representa uma venda com vendedor e valor. Escreva uma função que retorne um objeto que sumarize o total de vendas por vendedor.

const vendas = [
	{
		vendedor: "Jonathan",
		valorVendido: 1500,
	},
	{
		vendedor: "Maria",
		valorVendido: 2000,
	},
	{
		vendedor: "Jonathan",
		valorVendido: 3500,
	},
	{
		vendedor: "Guilherme",
		valorVendido: 1000,
	},
	{
		vendedor: "Jonathan",
		valorVendido: 4500,
	},
];

function somaVendedor(vendas) {
	const result = {};
	vendas.forEach((venda) => {
		if (result[venda.vendedor]) {
			result[venda.vendedor] += venda.valorVendido;
		} else {
			result[venda.vendedor] = venda.valorVendido;
		}
	});

	return result;
}

console.log(somaVendedor(vendas));
