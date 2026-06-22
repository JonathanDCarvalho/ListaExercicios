//17. Dado o objeto pessoa com propriedades nome e idade, acesse e imprima o valor de idade. Adicione uma nova propriedade chamada email ao objeto pessoa que já possui nome e idade.

let pessoa = {
	nome: "Jonathan",
	idade: 23,
};

console.log(pessoa.idade);
pessoa.email = "jonathan.prati@gmail.com";
console.log(pessoa.email);
console.log(pessoa);
