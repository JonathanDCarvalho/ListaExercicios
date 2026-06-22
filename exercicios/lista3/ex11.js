// 11. Implemente uma fila usando um array para simular o atendimento de uma clínica. Crie as funções chegarPaciente(nome) (enqueue), chamarProximo() (dequeue) e exibirFila(). Simule a chegada de 5 pacientes e o atendimento de 3, exibindo o estado da fila a cada operação.

class Fila {
	constructor() {
		this.itens = [];
	}

	chegarPaciente(nome) {
		this.itens.push(nome);

		console.log(`Paciente ${nome} chegou.`);
		this.exibirFila();
	}

	chamarProximo() {
		if (this.vazio()) {
			console.log("Não há pacientes na fila.");
			return;
		}

		const paciente = this.itens.shift();

		console.log(`Paciente ${paciente} chamado para atendimento.`);
		this.exibirFila();
	}

	exibirFila() {
		if (this.vazio()) {
			console.log("Fila vazia.\n");
			return;
		}

		console.log(`Fila: ${this.itens.join(" <- ")}\n`);
	}

	vazio() {
		return this.itens.length === 0;
	}
}

const clinica = new Fila();

clinica.chegarPaciente("Jonathan");
clinica.chegarPaciente("Maria");
clinica.chegarPaciente("João");
clinica.chegarPaciente("Vitória");
clinica.chegarPaciente("Guilherme");

clinica.chamarProximo();
clinica.chamarProximo();
clinica.chamarProximo();
