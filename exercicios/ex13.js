//13. Uma indústria faz a folha mensal de pagamentos de seus 80 empregados baseada no seguinte: existe uma tabela com os dados de cada funcionalidade: matrícula, nome e salário bruto. Escreva um programa que leia e processe a tabela e emita (escreva na tela), cada funcionário, seu contracheque, cujo formato é dado a seguir:
// ○ Matrícula:
// ○ Nome:
// ○ Salário bruto:
// ○ Dedução INSS:
// ○ Salário líquido:
// ○ (Dicas: desconto de 12%, salário líquido é a diferença entre salário bruto e a redução do INSS).

// Criei com 2, mas poderia ser os 80, poderia ser também um for com 80 posições onde eu peço os valores da tabela e depois imprimo, prefiri fazer desse jeito.
const funcionarios = [
	{
		nome: "Jonathan",
		matricula: 1,
		salarioBruto: 3000,
	},
	{
		nome: "Maria",
		matricula: 2,
		salarioBruto: 3500,
	},
];

for (let funcionario of funcionarios) {
	let inss = funcionario.salarioBruto * 0.12;

	let salarioLiquido = funcionario.salarioBruto - inss;

	console.log(`
		------------------------------
		Matrícula: ${funcionario.matricula}
		Nome: ${funcionario.nome}
		Salário bruto: R$ ${funcionario.salarioBruto}
		Dedução INSS: ${inss.toFixed(2)}
		Salário líquido: R$ ${salarioLiquido.toFixed(2)}
		------------------------------
`);
}
