//15. Criar e imprimir a matriz identidade MI[1..7,1..7] em que todos os elementos da diagonal principal são iguais a 1 e os demais são nulos.

let n = 7;

let M = [];

for (let i = 1; i <= n; i++) {
	M[i] = [];

	for (let j = 1; j <= n; j++) {
		if (i === j) {
			M[i][j] = 1;
		} else {
			M[i][j] = 0;
		}
	}
}

console.log("Matriz Identidade [1..7][1..7]");

for (let i = 1; i <= n; i++) {
	let linha = "";
	for (let j = 1; j <= n; j++) {
		linha += M[i][j] + "";
	}

	console.log(linha);
}
