// 10. Implemente uma pilha usando um array para simular o histórico de um navegador. Crie as funções visitar(pagina) (push), voltar() (pop) e paginaAtual() (peek). Simule uma sessão: visite 4 páginas, volte 2 vezes e exiba a página atual a cada operação.

class Pilha {
	constructor() {
		this.itens = [];
	}

	visitar(pagina) {
		this.itens.push(pagina);
		console.log(`Visitando: ${pagina}`);
		this.paginaAtual();
	}

	voltar() {
		if (this.isEmpty()) {
			console.log("Nenhuma página para voltar.");
			return;
		}

		const paginaRemovida = this.itens.pop();
		console.log(`Voltando para a página: ${paginaRemovida}`);
		this.paginaAtual();
	}

	paginaAtual() {
		if (this.isEmpty()) {
			console.log("Nenhuma página aberta.");
			return;
		}

		console.log(`Página atual: ${this.itens[this.itens.length - 1]}`);
	}

	isEmpty() {
		return this.itens.length === 0;
	}
}

const navegador = new Pilha();

navegador.visitar("google.com");
navegador.visitar("youtube.com");
navegador.visitar("github.com");
navegador.visitar("origamid.com");

navegador.voltar();
navegador.voltar();
