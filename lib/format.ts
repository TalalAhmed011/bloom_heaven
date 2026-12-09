export function money(amount: number, symbol = "Rs.") {
  return `${symbol} ${amount.toLocaleString("en-PK")}`;
}

export function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}
