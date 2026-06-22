//18. Crie um objeto chamado dados que contém várias propriedades, incluindo números, strings e arrays. Escreva uma função que retorne um novo objeto apenas com as propriedades que são arrays.

let dados = {
	nome: "Jonathan",
	idade: 23,
	cursosMatriculados: ["FullStack Junior", "Bootcamp Java"],
	endereco: {
		rua: "rua teste",
		numero: 1097,
		bairro: "bairro teste",
		cep: "12345-1234",
		cidade: "Campinas",
		estado: "SP",
		pais: "Brasil",
	},
	solteiro: true,
};

function novoObjecto(obj) {
	let newObject = {};

	for (let dado in obj) {
		if (Array.isArray(obj[dado])) {
			newObject[dado] = obj[dado];
		}
	}

	return newObject;
}

console.log(novoObjecto(dados));
