export type Currency = {
  code: string;
  name: string;
  symbol: string;
  rateToUsd: number;
};

export const currencies: Currency[] = [
  { code: "USD", name: "US Dollar", symbol: "$", rateToUsd: 1 },
  { code: "EUR", name: "Euro", symbol: "€", rateToUsd: 0.92 },
  { code: "GBP", name: "British Pound", symbol: "£", rateToUsd: 0.79 },
  { code: "INR", name: "Indian Rupee", symbol: "₹", rateToUsd: 83.2 },
  { code: "AED", name: "UAE Dirham", symbol: "د.إ", rateToUsd: 3.67 },
  { code: "CAD", name: "Canadian Dollar", symbol: "$", rateToUsd: 1.36 },
  { code: "AUD", name: "Australian Dollar", symbol: "$", rateToUsd: 1.52 },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", rateToUsd: 151.4 },
  { code: "SGD", name: "Singapore Dollar", symbol: "$", rateToUsd: 1.35 }
];

export function convertCurrency(amount: number, fromCode: string, toCode: string): number {
  const from = currencies.find((currency) => currency.code === fromCode);
  const to = currencies.find((currency) => currency.code === toCode);
  if (!from || !to || Number.isNaN(amount)) return 0;

  const usdAmount = amount / from.rateToUsd;
  return usdAmount * to.rateToUsd;
}
