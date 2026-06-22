// 6. Crie um array de objetos representando músicas, cada uma com título, artista e duração em segundos. Use for...of para exibir cada música no formato "Artista — Título (mm:ss)". Ao final, use forEach para somar a duração total e exiba-a no mesmo formato.

let musicas = [
	{
		titulo: "In the End",
		artista: "Linkin Park",
		duracao: 219,
	},
	{
		titulo: "Secrets",
		artista: "OneRepublic",
		duracao: 233,
	},
];

for (const musica of musicas) {
	let minutos = Math.floor(musica.duracao / 60);
	let segundos = musica.duracao % 60;

	console.log(`${musica.artista} — ${musica.titulo} (${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")})`);
}

let duracaoTotal = 0;

musicas.forEach((musica) => {
	duracaoTotal += musica.duracao;
});

let minutosTotais = Math.floor(duracaoTotal / 60);
let segundosTotais = duracaoTotal % 60;

console.log(`\nDuração total: ${String(minutosTotais).padStart(2, "0")}:${String(segundosTotais).padStart(2, "0")}`);
