// 5. Crie um objeto representando o orçamento mensal de uma pessoa, com categorias como alimentação, transporte, lazer e saúde, cada uma com valor planejado e valor gasto. Use for...in para percorrer as categorias e exibir se cada uma ficou dentro ou acima do orçamento, e calcule o saldo geral do mês.

let orcamento = {
	alimentacao: {
		planejado: 800,
		gasto: 900,
	},
	transporte: {
		planejado: 400,
		gasto: 450,
	},
	lazer: {
		planejado: 400,
		gasto: 250,
	},
	saude: {
		planejado: 200,
		gasto: 180,
	},
};

for (let i in orcamento) {
	console.log(`${i}: Valor Planejado: ${orcamento[i].planejado} | Valor Gasto: ${orcamento[i].gasto}`);
}

let totalPlanejado = 0;
let totalGasto = 0;

console.log("\n");

for (let i in orcamento) {
	let planejado = orcamento[i].planejado;
	let gasto = orcamento[i].gasto;

	totalPlanejado += planejado;
	totalGasto += gasto;

	if (gasto <= planejado) {
		console.log(`${i}: Dentro do orçamento (Planejado: R$ ${planejado} | Gasto: R$ ${gasto})`);
	} else {
		console.log(`${i}: Acima do orçamento (Planejado: R$ ${planejado} | Gasto: R$ ${gasto})`);
	}
}

let saldo = totalPlanejado - totalGasto;

console.log("\n==== RESUMO DO MÊS ====");
console.log(
	`Total planejado: ${totalPlanejado.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL",
	})}`,
);

console.log(
	`Total gasto: ${totalGasto.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL",
	})}`,
);

if (saldo >= 0) {
	console.log(
		`Saldo positivo: ${saldo.toLocaleString("pt-BR", {
			style: "currency",
			currency: "BRL",
		})}`,
	);
} else {
	console.log(
		`Saldo negativo: ${saldo.toLocaleString("pt-BR", {
			style: "currency",
			currency: "BRL",
		})}`,
	);
}
