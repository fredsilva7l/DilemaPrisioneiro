let minhaUltimaJogada = 'C';
module.exports = function(historicoOponente) {
  if (historicoOponente.length === 0) {
    minhaUltimaJogada = 'C';
    return 'C';
  }
  const ultimaOponente = historicoOponente[historicoOponente.length - 1];
  // Repete se ambos cooperaram ou ambos traíram
  if ((minhaUltimaJogada === 'C' && ultimaOponente === 'C') ||
      (minhaUltimaJogada === 'D' && ultimaOponente === 'D')) {
    return minhaUltimaJogada;
  }
  // Muda se houve exploração
  minhaUltimaJogada = minhaUltimaJogada === 'C' ? 'D' : 'C';
  return minhaUltimaJogada;
};