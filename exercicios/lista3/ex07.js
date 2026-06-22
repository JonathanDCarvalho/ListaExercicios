// 7. Crie um array de objetos com nome e nota de 6 alunos. Use for...of para classificar cada aluno (Aprovado, Recuperação ou Reprovado) e exibir o resultado. Use forEach para calcular e exibir separadamente a média dos aprovados e a média dos reprovados.

let alunos = [
	{
		nome: "Jonathan",
		nota: 10,
	},
	{
		nome: "Maria",
		nota: 9,
	},
	{
		nome: "João",
		nota: 8,
	},
	{
		nome: "José",
		nota: 7,
	},
	{
		nome: "Vitória",
		nota: 6,
	},
	{
		nome: "Guilherme",
		nota: 4,
	},
];

for (const aluno of alunos) {
	if (aluno.nota >= 7) {
		console.log(`O aluno ${aluno.nome} foi aprovado com a nota ${aluno.nota}`);
	} else if (aluno.nota >= 5) {
		console.log(`O aluno ${aluno.nome} está em recuperação pois ficou com a nota ${aluno.nota}`);
	} else {
		console.log(`O aluno ${aluno.nome} foi reprovado com a nota ${aluno.nota}`);
	}
}

let somaAprovados = 0;
let qtdAprovados = 0;

alunos.forEach((aluno) => {
	if (aluno.nota >= 7) {
		somaAprovados += aluno.nota;
		qtdAprovados++;
	}
});

console.log('\nMédia Alunos Aprovados:')
let mediaAprovados = somaAprovados / qtdAprovados;
console.log(`A média dos alunos aprovados é de ${mediaAprovados}`);
