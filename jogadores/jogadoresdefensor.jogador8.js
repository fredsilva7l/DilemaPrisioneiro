module.exports = function(historicoOponente) {
  if (historicoOponente.length < 3) return 'C';
  const ultimas3 = historicoOponente.slice(-3);
  if (ultimas3.filter(j => j === 'D').length >= 2) return 'D';
  return 'C';
};