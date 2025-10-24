module.exports = function(historicoOponente) {
  if (historicoOponente.length === 0) return 'C';
  const cooperacoes = historicoOponente.filter(j => j === 'C').length;
  const taxa = cooperacoes / historicoOponente.length;
  return taxa >= 0.5 ? 'C' : 'D';
};