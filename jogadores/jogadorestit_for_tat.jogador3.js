module.exports = function(historicoOponente) {
  if (historicoOponente.length === 0) return 'C';
  return historicoOponente[historicoOponente.length - 1];
};