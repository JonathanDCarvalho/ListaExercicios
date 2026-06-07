//12. Faça uma função que recebe, por parâmetro, a altura (alt) e o sexo de uma pessoa e retorna o seu peso ideal. Para homens, calcular o peso ideal usando a fórmula: peso ideal = 72.7 x alt - 58 e, para mulheres, peso ideal = 62.1 x alt - 44.7.

function pesoIdeal(altura, genero) {
	let generoFormatado = genero.toLowerCase();
	let peso;
	if (generoFormatado === "m") {
		peso = 72.7 * altura - 58;
		return peso.toFixed(2);
	} else if (generoFormatado === "f") {
		peso = 62.1 * altura - 44.7;
		return peso.toFixed(2);
	} else {
		return "Gênero inválido";
	}
}

console.log(`Peso Ideal: ${pesoIdeal(1.8, "M")}`);
