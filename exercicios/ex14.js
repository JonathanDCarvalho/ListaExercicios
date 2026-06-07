const prompt = require("prompt-sync")();

//14. A prefeitura de uma cidade fez uma pesquisa entre os seus habitantes, coletando dados sobre salário e número de filhos. Faça uma função que leia esses dados para um número não determinado de pessoas e retorne a média de salário da população, a média do número de filhos, o maior salário e o percentual de pessoas com salário até R$350,00.

function pesquisaHabitantes() {
	let somaSalarios = 0;
	let somaFilhos = 0;
	let qtdPessoas = 0;
	let maiorSalario = 0;
	let salarioAte350 = 0;

	while (true) {
		let salario = parseFloat(prompt("Digite o salário (para encerrar digite -1): "));

		if (salario === -1) {
			break;
		}

		let filhos = parseInt(prompt("Digite a quantidades de filhos: "));

		somaSalarios += salario;
		somaFilhos += filhos;
		qtdPessoas++;

		if (salario > maiorSalario) {
			maiorSalario = salario;
		}

		if (salario <= 350) {
			salarioAte350++;
		}
	}

	if (qtdPessoas === 0) {
		return "Nenhuma pessoa foi cadastrada";
	}

	let mediaSalarioPopulacao = somaSalarios / qtdPessoas;
	let mediaFilhoPopulacao = somaFilhos / qtdPessoas;

	let percentual = (salarioAte350 / qtdPessoas) * 100;

	return {
		mediaSalarioPopulacao: mediaSalarioPopulacao.toFixed(2),
		mediaFilhoPopulacao: mediaFilhoPopulacao.toFixed(2),
		maiorSalario: maiorSalario.toFixed(2),
		percentual: percentual.toFixed(2) + "%",
	};
}

console.log(pesquisaHabitantes());
