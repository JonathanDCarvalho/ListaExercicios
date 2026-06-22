// 3. Crie um objeto representando um funcionário com nome, cargo, salário e anos de experiência. Use for...in para listar todos os dados. Com base nos anos de experiência, calcule e exiba o bônus anual: até 2 anos = 5% do salário, de 3 a 5 anos = 10%, acima de 5 anos = 15%.

let funcionario = {
	nome: "Jonathan",
	cargo: "Desenvolvedor Full Stack Jr",
	salario: 4500,
	anosExperiencia: 2,
};

for (let dados in funcionario) {
	console.log(`${dados}: ${funcionario[dados]}`);
}

console.log("\n");

let percentualBonus = 0;
let anosExperiencia = funcionario.anosExperiencia;

if (anosExperiencia > 0 && anosExperiencia <= 2) {
	percentualBonus = 5 / 100;
} else if (anosExperiencia <= 5) {
	percentualBonus = 10 / 100;
} else if (anosExperiencia > 5) {
	percentualBonus = 15 / 100;
}

let valorBonus = (funcionario.salario * percentualBonus).toLocaleString("pt-BR", {
	style: "currency",
	currency: "BRL",
});
console.log(`O bônus anual do funcionário ${funcionario.nome} é de: ${valorBonus}`);
