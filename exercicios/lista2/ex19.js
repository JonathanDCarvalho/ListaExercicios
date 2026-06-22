//19. Dado dois objetos, obj1 e obj2, escreva uma função que crie um novo objeto combinando as propriedades de ambos, onde as propriedades de obj2 têm precedência sobre as do obj1 em caso de conflitos.

const data = {
	nome: "Jonathan",
	idade: 23,
	matricula: 12345,
	cursos: ["JavaScript", "TypeScript"],
};

console.log(data);

const cursosMatriculados = {
	cursos: ["+praTI, Bootcamp Java"],
};

console.log(cursosMatriculados);

function novoObjeto(obj1, obj2) {
	return {
		...obj1,
		...obj2,
	};
}

console.log(novoObjeto(data, cursosMatriculados));
