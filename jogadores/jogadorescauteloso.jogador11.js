module.exports = function(historicoOponente) {
  if (historicoOponente.length < 3) return 'C';
  const ultima = historicoOponente[historicoOponente.length - 1];
  const penultima = historicoOponente[historicoOponente.length - 2];
  if (ultima === 'D' && penultima === 'D') return 'D';
  return 'C';
};