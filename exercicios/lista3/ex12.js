// 12. Implemente uma lista ligada simples usando nós ({ valor, proximo }). Crie as funções adicionar(tarefa), remover(tarefa) e exibir() que percorre todos os nós. Simule um gerenciador de tarefas: adicione 4 tarefas, remova uma pelo nome e exiba a lista antes e depois.

class No {
	constructor(valor) {
		this.valor = valor;
		this.proximo = null;
	}
}

class ListaTarefas {
	constructor() {
		this.cabeca = null;
	}

	adicionar(tarefa) {
		const novoNo = new No(tarefa);

		if (!this.cabeca) {
			this.cabeca = novoNo;
			return;
		}

		let atual = this.cabeca;

		while (atual.proximo) {
			atual = atual.proximo;
		}

		atual.proximo = novoNo;
	}

	remover(tarefa) {
		if (!this.cabeca) {
			return;
		}

		if (this.cabeca.valor === tarefa) {
			this.cabeca = this.cabeca.proximo;
			return;
		}

		let atual = this.cabeca;

		while (atual.proximo) {
			if (atual.proximo.valor === tarefa) {
				atual.proximo = atual.proximo.proximo;
				return;
			}

			atual = atual.proximo;
		}
	}

	exibir() {
		if (!this.cabeca) {
			console.log("Nenhuma tarefa cadastrada.");
			return;
		}

		let atual = this.cabeca;

		while (atual) {
			console.log(`- ${atual.valor}`);
			atual = atual.proximo;
		}
	}
}

const tarefas = new ListaTarefas();

tarefas.adicionar("Estudar JavaScript");
tarefas.adicionar("Fazer exercícios");
tarefas.adicionar("Assistir aula");
tarefas.adicionar("Atualizar LinkedIn");

console.log("=== LISTA ANTES DA REMOÇÃO ===");
tarefas.exibir();

tarefas.remover("Assistir aula");

console.log("\n=== LISTA DEPOIS DA REMOÇÃO ===");
tarefas.exibir();
