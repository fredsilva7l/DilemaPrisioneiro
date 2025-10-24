module.exports = function(historicoOponente) {
  if (historicoOponente.length === 0) return 'C';
  const traicoes = historicoOponente.filter(j => j === 'D').length;
  if (traicoes > 0) {
    // Retalia por 2 rodadas para cada traição
    return traicoes * 2 > historicoOponente.length ? 'D' : 'C';
  }
  return 'C';
};