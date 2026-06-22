const prompt = require("prompt-sync")();

// 6. Ler três valores para os lados de um triângulo: A, B e C. Verificar se os lados fornecidos formam realmente um triângulo. Caso forme, deve ser indicado o tipo de triângulo: Isósceles, escaleno ou eqüilátero.
// ● Para verificar se os lados fornecidos formam triângulo: A < B + C e B < A + C e C < A + B
// ● Triângulo isósceles: possui dois lados iguais (A=B ou A=C ou B = C) ● Triângulo escaleno: possui todos os lados diferentes (A<>B e B <> C) ● Triângulo eqüilátero: possui todos os lados iguais (A=B e B=C)

function isTriangle(a, b, c) {
	let triangle = a < b + c && b < a + c && c < a + b;
	if (triangle) {
		if (a === b && b === c) {
			console.log("Triângulo equilátero");
		} else if (a === b || a === c || b === c) {
			console.log("Triângulo isósceles");
		} else if (a !== b && b !== c && a !== c) {
			console.log("Triângulo escaleno");
		}
	} else {
		console.log("Não é um triângulo");
	}
}

let a = Number(prompt("Digite lado A: "));
let b = Number(prompt("Digite lado B: "));
let c = Number(prompt("Digite lado C: "));

isTriangle(a, b, c);
