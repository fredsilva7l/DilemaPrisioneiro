# 🧠 Dilema do Prisioneiro Iterado

Este projeto simula um **torneio do Dilema do Prisioneiro**, onde diferentes estratégias de jogadores competem entre si ao longo de várias rodadas.  
Cada jogador decide se **coopera (C)** ou **trai (D)** com base no histórico do oponente.

---

## 🎯 Sobre o Dilema do Prisioneiro

O **Dilema do Prisioneiro** é um clássico problema da teoria dos jogos que demonstra como duas pessoas podem não cooperar, mesmo que isso seja melhor para ambas.

| Jogador 1 | Jogador 2 | Resultado (J1, J2) |
|------------|------------|--------------------|
| C          | C          | (3, 3) — ambos cooperam |
| C          | D          | (0, 5) — o traidor vence |
| D          | C          | (5, 0) — o traidor vence |
| D          | D          | (1, 1) — ambos perdem |

No **torneio iterado**, os mesmos jogadores jogam várias rodadas, podendo ajustar seu comportamento com base nas jogadas anteriores do oponente.

---

## 🧩 Estrutura do Projeto

📁 DILEMA
┣ 📁 jogadores
┃ ┣ 🧠 jogador1.js
┃ ┣ 🧠 jogador2.js
┃ ┣ ...
┃ ┗ 🧠 jogador12.js
┣ 📜 torneio.js
┗ 📜 ranking.md (gerado automaticamente)


Cada arquivo dentro da pasta `jogadores` representa uma **estratégia diferente**.  
O arquivo principal `torneio.js` executa todas as partidas e gera o ranking final.

---

## 👨‍💻 Exemplo de Jogador

Um jogador deve exportar uma função que recebe o **histórico do oponente** e o **próprio histórico** e retorna `'C'` (cooperar) ou `'D'` (trair):

```js
// jogadores/jogador4.js
module.exports = function (historicoOponente, meuHistorico) {
  return Math.random() < 0.5 ? 'C' : 'D';
};
```

Você pode criar suas próprias estratégias e adicionar novos arquivos na pasta jogadores/.

⚙️ Como Executar o Torneio

### 1. Clone o repositório

```bash
git clone https://github.com/fredsilva7/DilemaPrisioneiro.git
cd DilemaPrisioneiro
```

### 2. Certifique-se de ter o Node.js instalado

Verifique sua versão:

```bash
node -v
```

### 3. Execute o torneio

```bash
node torneio.js
```

O *script* irá:

- Ler todos os arquivos de estratégia dentro da pasta `jogadores`;
- Fazer todos os jogadores competirem entre si (incluindo contra si mesmos);
- Exibir os resultados no terminal;
- Gerar um arquivo `ranking.txt` com o ranking final.

## 🏆 Exemplo de Saída no Terminal

```md
=== PARTIDA: jogador1 vs jogador2 ===
Rodada 1: C vs D | 0-5 | Total: 0-5
...
FINAL DA PARTIDA: jogador1 180 x 210 jogador2

# === RANKING FINAL DO TORNEIO ===

| Posição | Jogador                     | Pontos | Média/Partida |
| --------|----------------------------|--------|--------------- |
|      🥇 | jogadoresrancoroso.jogador5 |   6872 | 298.78 |
|      🥈 | jogadorestit_for_tat.jogador3 |   6247 | 271.61 |
|      🥉 | jogadorespavlov.jogador7   |   6228 | 270.78 |
|       4 | jogadoresdefensor.jogador8 |   6209 | 269.96 |

```

## 📈 Personalizações

Você pode ajustar as configurações no topo do arquivo `torneio.js`:

```js
const NUM_JOGADORES = 12; // total de jogadores
const NUM_RODADAS = 100;  // rodadas por partida
```

Também é possível alterar as recompensas:

```js
const PONTOS = {
  CC: [3, 3],
  CD: [0, 5],
  DC: [5, 0],
  DD: [1, 1]
};
```

## 🤝 Contribuições

Sinta-se à vontade para criar novas estratégias e enviar ***pull requests*** com jogadores criativos!
 Cada jogador deve estar em um arquivo separado dentro de `jogadores/` e seguir o padrão de exportação.

------

## 📜 Licença

Este projeto é livre para estudo e experimentação.
 Créditos: inspirado no clássico **Dilema do Prisioneiro Iterado** da Teoria dos Jogos.

------

💡 *Experimente criar jogadores que aprendem, perdoam, ou punem!*
