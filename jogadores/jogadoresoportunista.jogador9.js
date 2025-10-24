module.exports = function(historicoOponente) {
  if (historicoOponente.length < 2) return 'D';
  const ultimas2 = historicoOponente.slice(-2);
  if (ultimas2.every(j => j === 'C')) return 'D';
  return 'C';
};