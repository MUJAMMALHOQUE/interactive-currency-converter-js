export function convertCurrency(amount, fromRate, toRate) {
  if (!amount || isNaN(amount)) return 0;
  // বেস কারেন্সি সাপেক্ষে হিসাব
  return (amount * toRate).toFixed(2);
}