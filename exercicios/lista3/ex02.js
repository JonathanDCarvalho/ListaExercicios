// 2. Crie dois objetos representando personagens de um jogo, cada um com as propriedades: nome, vida, ataque e defesa. Use for...in para exibir os atributos de cada personagem lado a lado e determine qual deles tem maior poder total (soma de vida + ataque + defesa).

let goku = {
	nome: "Kakaroto",
	vida: 3000,
	ataque: 8000,
	defesa: 6300,
};

let vegeta = {
	nome: "Vegeta",
	vida: 2500,
	ataque: 6000,
	defesa: 2300,
};

for (let atributo in goku) {
	console.log(`${atributo}: ${goku[atributo]} | ${vegeta[atributo]}`);
}

let poderGoku = 0;
let poderVegeta = 0;

for (let poder in goku) {
	if (typeof goku[poder] === "number") {
		poderGoku += goku[poder];
	}
}

for (let poder in vegeta) {
	if (typeof vegeta[poder] === "number") {
		poderVegeta += vegeta[poder];
	}
}

console.log("\n");

if (poderGoku > poderVegeta) {
	console.log(`${goku.nome} é mais forte!`);
} else if (poderVegeta > poderGoku) {
	console.log(`${vegeta.nome} é mais forte!`);
} else {
	console.log("Empate!");
}
