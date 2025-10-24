module.exports = function(historicoOponente) {
  if (historicoOponente.length === 0) return 'C';
  const ultima = historicoOponente[historicoOponente.length - 1];
  if (ultima === 'D' && Math.random() < 0.3) return 'C';
  return ultima;
};