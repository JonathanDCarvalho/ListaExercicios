// 20. Dado um array de strings, crie um objeto onde cada string é uma chave, e seu valor é o número de vezes que a string aparece no array.

const frutas = ["Laranja", "Limão", "Maçã", "Uva", "Laranja", "Melância", "Laranja"];
const result = {};

for (const fruta of frutas) {
	if (result[fruta]) {
		result[fruta]++;
	} else {
		result[fruta] = 1;
	}
}

console.log(result);
