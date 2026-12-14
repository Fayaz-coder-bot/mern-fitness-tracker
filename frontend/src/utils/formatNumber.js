export const formatNumber = (n) => {
  if (n === null || n === undefined) return '0';
  return new Intl.NumberFormat('en-US').format(n);
};

export const formatCalories = (n) => `${formatNumber(n)} kcal`;

export const formatWeight = (n, units = 'metric') => {
  if (n == null) return '—';
  return units === 'imperial' ? `${(n * 2.20462).toFixed(1)} lb` : `${n} kg`;
};

export const round = (n, decimals = 1) => {
  if (n == null) return 0;
  return Math.round(n * 10 ** decimals) / 10 ** decimals;
};