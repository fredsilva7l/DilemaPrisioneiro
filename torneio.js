// torneio.js
const fs = require('fs');
const path = require('path');

// === CONFIGURAÇÃO ===
const NUM_JOGADORES = 12;
const NUM_RODADAS = 100;
const PASTA_JOGADORES = './jogadores';
const ARQUIVO_RANKING = 'ranking.md';

// === PONTUAÇÃO ===
const PONTOS = {
  CC: [3, 3],
  CD: [0, 5],
  DC: [5, 0],
  DD: [1, 1]
};

// === CARREGAR JOGADORES ===
function carregarJogadores() {
  const jogadores = [];
  const arquivos = fs.readdirSync(PASTA_JOGADORES);

  for (let i = 1; i <= NUM_JOGADORES; i++) {
    const padrao = new RegExp(`jogador${i}\\.js$`);
    const arquivo = arquivos.find(a => padrao.test(a));

    if (!arquivo) {
      console.error(`Erro: jogador${i}.js não encontrado`);
      process.exit(1);
    }

    const caminho = path.join(PASTA_JOGADORES, arquivo);
    const estrategia = require(path.resolve(caminho));

    jogadores.push({
      id: i,
      nome: arquivo.replace('.js', ''),
      estrategia,
      pontuacaoTotal: 0,
      partidasJogadas: 0
    });
  }

  return jogadores;
}

// === EXECUTAR PARTIDA ===
function executarPartida(j1, j2) {
  console.log(`\n=== PARTIDA: ${j1.nome} vs ${j2.nome} ===`);

  const historico1 = [];
  const historico2 = [];
  let pontos1 = 0;
  let pontos2 = 0;

  for (let rodada = 1; rodada <= NUM_RODADAS; rodada++) {
    const jogada1 = j1.estrategia(historico2.slice(), historico1.slice());
    const jogada2 = j2.estrategia(historico1.slice(), historico2.slice());

    // Validar jogadas
    if (jogada1 !== 'C' && jogada1 !== 'D') {
      throw new Error(`${j1.nome} retornou jogada inválida: ${jogada1}`);
    }
    if (jogada2 !== 'C' && jogada2 !== 'D') {
      throw new Error(`${j2.nome} retornou jogada inválida: ${jogada2}`);
    }

    historico1.push(jogada1);
    historico2.push(jogada2);

    const chave = jogada1 + jogada2;
    const [pts1, pts2] = PONTOS[chave];

    pontos1 += pts1;
    pontos2 += pts2;

    console.log(`Rodada ${rodada}: ${jogada1} vs ${jogada2} | ${pts1}-${pts2} | Total: ${pontos1}-${pontos2}`);
  }

  console.log(`FINAL DA PARTIDA: ${j1.nome} ${pontos1} x ${pontos2} ${j2.nome}`);

  return {
    j1: { nome: j1.nome, pontos: pontos1, historico: historico1 },
    j2: { nome: j2.nome, pontos: pontos2, historico: historico2 },
  };
}

// === EXECUTAR TORNEIO ===
function executarTorneio() {
  console.log('=== INICIANDO TORNEIO DO DILEMA DO PRISIONEIRO ITERADO ===');
  console.log(`Jogadores: ${NUM_JOGADORES} | Rodadas por partida: ${NUM_RODADAS}\n`);

  const jogadores = carregarJogadores();
  const historicoCompleto = [];

  // Todas as combinações (incluindo jogador vs ele mesmo)
  for (let i = 0; i < jogadores.length; i++) {
    for (let j = 0; j < jogadores.length; j++) {
      const resultado = executarPartida(jogadores[i], jogadores[j]);

      jogadores[i].pontuacaoTotal += resultado.j1.pontos;
      jogadores[i].partidasJogadas++;

      if (i !== j) {
        jogadores[j].pontuacaoTotal += resultado.j2.pontos;
        jogadores[j].partidasJogadas++;
      }

      historicoCompleto.push(resultado);
    }
  }

  // Gerar ranking
  gerarRanking(jogadores);

  console.log('\n=== TORNEIO FINALIZADO ===');
}

// === GERAR RANKING ===
function buscarPosicao(value) {
  const map = {
    0: '🥇',
    1: '🥈',
    2: '🥉'
  };
  return map[value] ?? value + 1;
}
function gerarRanking(jogadores) {
  jogadores.sort((a, b) => b.pontuacaoTotal - a.pontuacaoTotal);

  let ranking = '# === RANKING FINAL DO TORNEIO ===\n\n';
  ranking += '| Posição | Jogador                     | Pontos | Média/Partida |\n';
  ranking += '| --------|----------------------------|--------|--------------- |\n';

  console.log('\n' + ranking);

  jogadores.forEach((j, idx) => {
    const media = (j.pontuacaoTotal / j.partidasJogadas).toFixed(2);
    console.log('🚀 ~ torneio.js:132 ~ gerarRanking ~ j.partidasJogadas:', j.partidasJogadas);
    console.log('🚀 ~ torneio.js:132 ~ gerarRanking ~ j.pontuacaoTotal:', j.pontuacaoTotal);
    const linha = `| ${String(buscarPosicao(idx)).padStart(7)} | ${j.nome.padEnd(26)} | ${String(j.pontuacaoTotal).padStart(6)} | ${media} |\n`;
    ranking += linha;
    console.log(linha.trim());
  });

  fs.writeFileSync(ARQUIVO_RANKING, ranking);
  console.log(`\nRanking salvo em: ${ARQUIVO_RANKING}`);
}

// === EXECUTAR ===
if (!fs.existsSync(PASTA_JOGADORES)) {
  fs.mkdirSync(PASTA_JOGADORES);
}

executarTorneio();
